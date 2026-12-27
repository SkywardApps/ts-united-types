[@skywardapps/ts-united-types](README.md) / Exports

# @skywardapps/ts-united-types

## Table of contents

### Classes

- [UnitConversion](classes/UnitConversion.md)
- [UnitedRatio](classes/UnitedRatio.md)
- [UnitedScalar](classes/UnitedScalar.md)

### Functions

- [converter](modules.md#converter)
- [ratio](modules.md#ratio)
- [scalar](modules.md#scalar)

## Functions

### converter

Create a converter between one unit and another.

- For custom units, supply two equivalent quantities, for example
  `converter(1, 'meter', 100, 'centimeters')`.
- For units known to [convert-units](https://github.com/convert-units/convert-units),
  use `converter('m', 'cm')`. Both units must belong to the same family.

#### Defined in

[converter.ts:7](https://github.com/SkywardApps/ts-united-types/blob/d3c721b/src/converter.ts#L7)

<details>
<summary>Conversion signatures by unit family</summary>

▸ **converter**<`InT`, `OutT`\>(`inV`, `inT`, `outV`, `outT`): [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Area` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Area`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Distance` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Distance`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Angle` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Angle`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.ApparentPower` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.ApparentPower`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Current` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Current`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Ditgital` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Ditgital`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Energy` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Energy`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Frequency` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Frequency`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Illuminance` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Illuminance`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Mass` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Mass`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Pace` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Pace`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.PartsPer` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.PartsPer`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Power` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Power`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Pressure` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Pressure`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.ReactiveEnergy` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.ReactiveEnergy`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.ReactivePower` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.ReactivePower`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Speed` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Speed`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Temperature` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Temperature`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Time` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Time`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Voltage` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Voltage`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.Volume` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.Volume`, `OutT`\>

▸ **converter**<`InT`, `OutT`\>(`inT`, `outT`): `OutT` extends `autoConverter.VolumeFlowRate` ? [`UnitConversion`](classes/UnitConversion.md)<`InT`, `OutT`\> : `UnitTypeError`<``"Mismatched unit type for converter"``, `autoConverter.VolumeFlowRate`, `OutT`\>

</details>

___

### ratio

▸ **ratio**<`InT`, `OutT`\>(`inV`, `inT`, `outT`): [`UnitedRatio`](classes/UnitedRatio.md)<`InT`, `OutT`\>

#### Type parameters

| Name | Type |
| :------ | :------ |
| `InT` | extends `string` |
| `OutT` | extends `string` |

#### Parameters

| Name | Type |
| :------ | :------ |
| `inV` | `number` |
| `inT` | `InT` |
| `outT` | `OutT` |

#### Returns

[`UnitedRatio`](classes/UnitedRatio.md)<`InT`, `OutT`\>

#### Defined in

[ratio.ts:6](https://github.com/SkywardApps/ts-united-types/blob/c4003f7/src/ratio.ts#L6)

▸ **ratio**<`InT`, `OutT`\>(`inV`, `inT`, `outV`, `outT`): [`UnitedRatio`](classes/UnitedRatio.md)<`InT`, `OutT`\>

#### Type parameters

| Name | Type |
| :------ | :------ |
| `InT` | extends `string` |
| `OutT` | extends `string` |

#### Parameters

| Name | Type |
| :------ | :------ |
| `inV` | `number` |
| `inT` | `InT` |
| `outV` | `number` |
| `outT` | `OutT` |

#### Returns

[`UnitedRatio`](classes/UnitedRatio.md)<`InT`, `OutT`\>

#### Defined in

[ratio.ts:7](https://github.com/SkywardApps/ts-united-types/blob/c4003f7/src/ratio.ts#L7)

___

### scalar

▸ **scalar**<`N`\>(`v`, `u`): [`UnitedScalar`](classes/UnitedScalar.md)<`N`\>

#### Type parameters

| Name | Type |
| :------ | :------ |
| `N` | extends `string` |

#### Parameters

| Name | Type |
| :------ | :------ |
| `v` | `number` |
| `u` | `N` |

#### Returns

[`UnitedScalar`](classes/UnitedScalar.md)<`N`\>

#### Defined in

[scalar.ts:4](https://github.com/SkywardApps/ts-united-types/blob/c4003f7/src/scalar.ts#L4)
