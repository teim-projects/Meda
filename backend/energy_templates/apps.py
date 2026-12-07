from django.apps import AppConfig


class EnergyTemplatesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'energy_templates'

    def ready(self):
        import energy_templates.signals  # noqa: F401
