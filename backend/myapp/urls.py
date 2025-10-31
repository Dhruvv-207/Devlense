from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    SignupView, 
    LoginView, 
    ProfileView, 
    ResumeDetailView, 
    AnalyzeResumeView,
    MatchJobsView,
    PredictSelectionView,
    CodeAnalyzeView
)

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('resumes/<int:pk>/', ResumeDetailView.as_view(), name='resume-detail'),
    path('analyze-resume/', AnalyzeResumeView.as_view(), name='analyze-resume'),
    path('match-jobs/', MatchJobsView.as_view(), name='match-jobs'),
    path('predict-selection/', PredictSelectionView.as_view(), name='predict-selection'),
    path('analyze-code/', CodeAnalyzeView.as_view(), name='analyze-code'),
]