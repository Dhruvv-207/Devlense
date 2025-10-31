from django.contrib import admin
from .models import Resume, CodeAnalysis

# Register your models here.
@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ['user', 'title', 'created_at', 'updated_at']
    list_filter = ['created_at', 'updated_at']
    search_fields = ['user__first_name', 'user__last_name', 'title']
    readonly_fields = ['created_at', 'updated_at']

@admin.register(CodeAnalysis)
class CodeAnalysisAdmin(admin.ModelAdmin):
    list_display = ['user', 'filename', 'total_files', 'total_loc', 'complexity', 'created_at']
    list_filter = ['complexity', 'created_at']
    search_fields = ['user__username', 'filename']
    readonly_fields = ['created_at']
