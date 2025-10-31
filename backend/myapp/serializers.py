from rest_framework import serializers
from .models import Resume, CodeAnalysis

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = ['id', 'title', 'personal_info', 'summary', 'experience', 'education', 'skills', 'projects', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)

class CodeAnalysisSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    class Meta:
        model = CodeAnalysis
        fields = [
            'id', 'user', 'filename', 'total_files', 'total_loc', 'languages', 'structure',
            'strengths', 'improvements', 'complexity', 'recommendations', 'created_at'
        ]
        read_only_fields = ['id', 'user', 'created_at']