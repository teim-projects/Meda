from django.db.models import Count, Q
from rest_framework import generics, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken  # ← Make sure this import works
from .captcha import generate_captcha_challenge
from .models import Category, Staff
from .serializers import LoginSerializer, UserSerializer, CategorySerializer, StaffSerializer


class CaptchaView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        challenge = generate_captcha_challenge()
        return Response(challenge, status=status.HTTP_200_OK)


class LoginView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_scope = 'login'

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            return Response(serializer.validated_data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)

class CategoryListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAdminUser]
    serializer_class = CategorySerializer

    def get_queryset(self):
        qs = Category.objects.annotate(staff_count_annotated=Count('staff_members')).order_by('name')
        search = (self.request.query_params.get('search') or '').strip()
        if search:
            qs = qs.filter(Q(name__icontains=search) | Q(description__icontains=search))
        limit = self.request.query_params.get('limit')
        if limit and limit.isdigit():
            qs = qs[:min(int(limit), 200)]
        return qs

class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [permissions.IsAdminUser]
    queryset = Category.objects.annotate(staff_count_annotated=Count('staff_members'))
    serializer_class = CategorySerializer

class StaffListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAdminUser]
    serializer_class = StaffSerializer

    def get_queryset(self):
        qs = Staff.objects.select_related('category').order_by('-created_at')
        search = (self.request.query_params.get('search') or '').strip()
        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(email__icontains=search)
                | Q(role__icontains=search)
                | Q(category__name__icontains=search)
            )
        limit = self.request.query_params.get('limit')
        if limit and limit.isdigit():
            qs = qs[:min(int(limit), 200)]
        return qs

class StaffDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [permissions.IsAdminUser]
    queryset = Staff.objects.select_related('category')
    serializer_class = StaffSerializer

