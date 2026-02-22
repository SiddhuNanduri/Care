import 'package:care_platform_mobile/src/app.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('app starts', (tester) async {
    await tester.pumpWidget(const CarePlatformApp());
    expect(find.text('Care Platform'), findsOneWidget);
  });
}
