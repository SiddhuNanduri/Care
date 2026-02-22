import 'package:flutter/material.dart';

import '../../core/routing/app_router.dart';

class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Login')),
      body: Center(
        child: ElevatedButton(
          onPressed: () => Navigator.of(context).pushNamed(AppRouter.roleSelection),
          child: const Text('Continue (Placeholder)'),
        ),
      ),
    );
  }
}
