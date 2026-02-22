enum AppEnvironment { dev, stage, prod }

class EnvironmentConfig {
  const EnvironmentConfig({required this.environment, required this.apiBaseUrl});

  final AppEnvironment environment;
  final String apiBaseUrl;

  static EnvironmentConfig fromDartDefine() {
    const env = String.fromEnvironment('ENVIRONMENT', defaultValue: 'dev');
    const apiBaseUrl = String.fromEnvironment(
      'API_BASE_URL',
      defaultValue: 'http://localhost:3000/v1',
    );

    return EnvironmentConfig(
      environment: switch (env) {
        'stage' => AppEnvironment.stage,
        'prod' => AppEnvironment.prod,
        _ => AppEnvironment.dev,
      },
      apiBaseUrl: apiBaseUrl,
    );
  }
}
