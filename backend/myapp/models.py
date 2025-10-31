from django.db import models
from django.contrib.auth.models import User
import json

# Create your models here.

class Resume(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='resumes')
    title = models.CharField(max_length=255, default="My Resume")
    personal_info = models.JSONField(default=dict)
    summary = models.TextField(blank=True)
    experience = models.JSONField(default=list)
    education = models.JSONField(default=list)
    skills = models.JSONField(default=dict)
    projects = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return f"{self.user.first_name}'s Resume - {self.title}"

class CodeAnalysis(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='code_analyses')
    filename = models.CharField(max_length=255)
    total_files = models.IntegerField()
    total_loc = models.IntegerField()
    languages = models.JSONField(default=list)
    structure = models.TextField()
    strengths = models.JSONField(default=list)
    improvements = models.JSONField(default=list)
    complexity = models.CharField(max_length=32)
    recommendations = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.filename} ({self.created_at})"
