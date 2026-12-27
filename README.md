# Wavebox

A basic wave generator/sandbox, with demonstrations and exersizes. For learning about waves to a rougly A-level standard, capable of demonstrating superposition, interference and standing waves.

Made with SvelteKit and HTML Canvas.

## Development

```sh
pnpm install
pnpm dev
```

## Contributing demonstrations and exersises

These are designed to be easily added, by simply adding to a list.

### Demonstrations

These are stored in `/src/lib/demos.ts`.

The basics:
```js
{
    slug: 'superposition', // forms part of the url for the demo
    name: 'Superposition',
    description: 'The sum of the displacements of two waves...'
```

The `waves` property is an array containing the waves that are listed as cards beneath the graph that the user can adjust.
```js
    waves: [
        new WaveModel(25, 200, 0.7, 0, { color: '#ff050d80' }),
        new WaveModel(25, 100, 0.7, 0, { color: '#0044ff80' })
    ],
```

The `derivedWaves` property is an callback function it is passed the latest version of the `waves` returns the returns 'resultant' waves. Currently, `SuperposedWave` is the only option. This is the simplest example of a derivedWaves function, that will superpose all the waves together. 
```js
    derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })]
}
```

### Exersises

These are stored in `/src/lib/levels.ts`.

```js
{
    index: 1, // sequential id
    name: 'Complete constructive interference',
    description: 'Set the variables of Wave 2...',
    customPage: false,
    hint: 'Think about the rules...',
```

The `waves` and `derivedWaves` properties work the same as for demonstrations.

```js
    waves: [new WaveModel(null, null, null, null, { color: '#0044ff80' })], // 'null' indicates a variable the user must enter
    derivedWaves: (waves) => [new SuperposedWave(waves, { color: 'black' })],
```

There is also a `lockedWaves` property, which the user cannot edit. These are also passed to the derivedWaves function.

```js
    lockedWaves: [new WaveModel(50, 200, 0.8, 0, { color: '#ff050d80' })],
```

The `checkFn` is used to decide whether the user has completed the exercise correctly, by returning true or false. It is passed all the `lockedWaves` and `waves`.

```js
    checkFn: (waves) => {
        const wave1 = waves[0];
        const wave2 = waves[1];
        if (
            wave1 && wave2 &&
            wave1.amplitude !== null &&
            wave1.frequency !== null &&
            wave1.wavelength !== null &&
            wave1.amplitude === wave2.amplitude &&
            wave1.frequency === wave1.frequency &&
            wave1.wavelength === wave2.wavelength
        ) {
            return true;
        }
        return false;
    }
}
```
