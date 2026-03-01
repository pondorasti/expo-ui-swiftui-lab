# Expo UI SwiftUI Lab

Starter Expo app scaffolded to exercise the beta `@expo/ui/swift-ui` components on iOS.

## Included

- Expo Router tabs app
- `@expo/ui` beta package
- `expo-dev-client` for native development builds
- `expo-build-properties` configured with iOS deployment target `16.0`

The iOS screens in `app/(tabs)/index.ios.tsx` and `app/(tabs)/two.ios.tsx` use all current SwiftUI exports from `@expo/ui/swift-ui`, including:

- Layout and containers (`Host`, `HStack`, `VStack`, `ZStack`, `Group`, `ScrollView`, `Form`, `List`, `Section`, `Grid`)
- Inputs and controls (`Button`, `Toggle`, `Slider`, `Stepper`, `TextField`, `SecureField`, `DatePicker`, `Picker`, `ColorPicker`)
- Menus and presentation (`Menu`, `ContextMenu`, `ConfirmationDialog`, `Popover`, `BottomSheet`, `ShareLink`)
- Visual and data components (`Image`, `Label`, `LabeledContent`, `ProgressView`, `Gauge`, `Chart`, `ContentUnavailableView`)
- Advanced/interop components (`Namespace`, `GlassEffectContainer`, `RNHostView`)
- Shapes (`Rectangle`, `RoundedRectangle`, `Ellipse`, `UnevenRoundedRectangle`, `Capsule`, `Circle`, `ConcentricRectangle`)

## Run

```bash
npm install
npm run ios:run
npm run start:dev-client
```

Then open the generated development build on iOS.

> `@expo/ui/swift-ui` is not available in Expo Go.
