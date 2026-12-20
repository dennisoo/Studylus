import { expect, test, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  handle: vi.fn(),
  on: vi.fn(),
  send: vi.fn(),
  updater: { on: vi.fn(), checkForUpdates: vi.fn(), quitAndInstall: vi.fn() }
}))
vi.mock('electron', () => ({
  app: { isPackaged: true },
  ipcMain: { handle: mocks.handle, on: mocks.on },
  BrowserWindow: { getAllWindows: () => [{ webContents: { send: mocks.send } }] }
}))
vi.mock('electron-updater', () => ({ default: { autoUpdater: mocks.updater } }))

import { registerUpdates } from '../src/main/updates'

test('notifies during the download and only installs on request once ready', async () => {
  const platform = Object.getOwnPropertyDescriptor(process, 'platform')!
  Object.defineProperty(process, 'platform', { value: 'win32' })
  try {
    registerUpdates()
    const check = mocks.handle.mock.calls[0]![1]
    const install = mocks.on.mock.calls[0]![1]
    const emit = (event: string) => mocks.updater.on.mock.calls.find(([key]) => key === event)![1]()
    mocks.updater.checkForUpdates.mockRejectedValueOnce(Object.assign(
      new Error('/releases/download/v1.0.0/latest.yml'), { code: 'ERR_UPDATER_CHANNEL_FILE_NOT_FOUND' }
    ))
    expect(await check()).toBe('current')
    mocks.updater.checkForUpdates.mockRejectedValueOnce(new Error('offline'))
    expect(await check()).toBe('error')
    const download = Promise.withResolvers<void>()
    mocks.updater.checkForUpdates.mockReturnValueOnce({ downloadPromise: download.promise })
    const pending = check()
    emit('update-available')
    expect(await check()).toBe('downloading')
    expect(mocks.send).toHaveBeenLastCalledWith('updates:state', 'downloading')
    install()
    expect(mocks.updater.quitAndInstall).not.toHaveBeenCalled()
    emit('update-downloaded')
    download.resolve()
    expect(await pending).toBe('ready')
    expect(mocks.send).toHaveBeenLastCalledWith('updates:state', 'ready')
    expect(mocks.updater.quitAndInstall).not.toHaveBeenCalled()
    install()
    expect(mocks.updater.quitAndInstall).toHaveBeenCalledWith(true, true)
  } finally {
    Object.defineProperty(process, 'platform', platform)
  }
})
