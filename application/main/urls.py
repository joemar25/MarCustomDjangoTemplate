from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("home/", views.index, name="home"),
    path("index/", views.index, name="index_alias"),
    path("settings/", views.settings, name="settings"),
    path("guest/", views.main, name="main"),
    path("guest/index/", views.main, name="main_alias"),
]
