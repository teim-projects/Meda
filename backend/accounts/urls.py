from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    CaptchaView,
    LoginView, 
    UserProfileView, 
    CategoryListCreateView, 
    CategoryDetailView, 
    StaffListCreateView, 
    StaffDetailView
)

urlpatterns = [
    path('captcha/', CaptchaView.as_view(), name='captcha'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/', UserProfileView.as_view(), name='profile'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Categories API
    path('categories/', CategoryListCreateView.as_view(), name='category-list-create'),
    path('categories/<int:pk>/', CategoryDetailView.as_view(), name='category-detail'),

    # Staff API
    path('staff/', StaffListCreateView.as_view(), name='staff-list-create'),
    path('staff/<int:pk>/', StaffDetailView.as_view(), name='staff-detail'),
]
