from rest_framework import routers

from presentation.art.controller.art_work_controller import ArtWorkController

router = routers.SimpleRouter()

router.register(r"art_work", ArtWorkController, basename='')

urlpatterns = []
urlpatterns += router.urls
