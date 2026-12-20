# Matplotlib backend of the app: plt.show() hands every open figure to the page as a PNG.
# Matplotlib finds it through MPLBACKEND, see worker.ts. studylus_page is provided there too.
import io

from matplotlib._pylab_helpers import Gcf
from matplotlib.backends.backend_agg import FigureCanvasAgg as FigureCanvas
from pyodide.ffi import to_js
from studylus_page import show_plot

__all__ = ["FigureCanvas", "show"]


def show(*_args, **_kwargs):
    for manager in Gcf.get_all_fig_managers():
        image = io.BytesIO()
        manager.canvas.figure.savefig(image, format="png", dpi=150)
        show_plot(to_js(image.getvalue()))
    Gcf.destroy_all()
