# Runs main.py like `python main.py` would, without our own frames in the traceback.
import sys
import traceback
import types


def run_main():
    main = types.ModuleType("__main__")
    main.__file__ = "main.py"
    sys.modules["__main__"] = main
    sys.argv = ["main.py"]
    try:
        with open("main.py", "rb") as file:
            source = file.read()
        exec(compile(source, "main.py", "exec"), main.__dict__)
    except SystemExit as error:
        if error.code is not None and not isinstance(error.code, int):
            print(error.code, file=sys.stderr)
    except BaseException as error:
        traceback.print_exception(error.with_traceback(error.__traceback__.tb_next))
    finally:
        # Text without a final newline is still in the buffer.
        for stream in (sys.stdout, sys.stderr):
            if not stream.closed:
                stream.flush()


run_main()
