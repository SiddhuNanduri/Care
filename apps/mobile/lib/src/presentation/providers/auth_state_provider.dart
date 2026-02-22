import 'package:flutter_riverpod/flutter_riverpod.dart';

enum AuthState { unauthenticated, authenticated }

final authStateProvider = StateProvider<AuthState>((_) => AuthState.unauthenticated);
