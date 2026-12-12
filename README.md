# @mapconductor/js-for-longdo

The framework-independent half of the MapConductor Longdo Map provider:
controller, overlay renderers and layers, designs, view state, zoom/altitude
conversion and the Longdo Map API3 loader. UI bindings add only a map view on
top: `@mapconductor/vue-for-longdo` today, `react-for-longdo` later
(see `../VUE_PORT.md`).

Moved out of react-for-longdo without behaviour changes. Until react-for-longdo
is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.
`./state` is a native-safe entry (designs and view state only, no Longdo API).

```shell
npm run build   # tsup (index + state)
npm test        # node:test cases, no DOM needed
```
