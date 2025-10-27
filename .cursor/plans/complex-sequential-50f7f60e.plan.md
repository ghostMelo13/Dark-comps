<!-- 50f7f60e-15d7-411e-9d52-b941e5ed46b4 2c4dd1e1-b7fd-42af-ac7d-4b6ed304130c -->
# Complex Sequential 3D Text Animation

## Implementation Approach

Use Framer Motion's `useAnimate` hook to create a sequenced animation with three distinct phases that loop infinitely:

1. **Phase 1: Forward Flip** - Characters flip forward (first to last) with two-layer effect
2. **Pause** - Brief pause between phases
3. **Phase 2: Reverse Flip** - Characters flip in reverse order (last to first) with two-layer effect
4. **Pause** - Brief pause
5. **Phase 3: Slow Forward Flip** - Characters flip forward again but 3x slower
6. **Loop** - Return to Phase 1

## Key Changes to `src/components/animated/dark28/index.tsx`

### Structure

- Replace declarative `motion` animations with `useAnimate` hook
- Create refs for both text layers (top layer: zinc-200, bottom layer: amber-300)
- Use `useEffect` to trigger the animation sequence on mount
- Store character elements in ref arrays for precise control

### Animation Sequence

```javascript
const sequence = [
  // Phase 1: Forward flip (0.09s delay per char)
  // - Top layer: rotateX 0→90, blur 0→3px
  // - Bottom layer: rotateX -90→0, blur 3px→0, opacity 0→1
  
  // Pause (0.5s)
  
  // Phase 2: Reverse flip (0.09s delay per char, reverse order)
  // - Bottom layer: rotateX 0→90, blur 0→3px  
  // - Top layer: rotateX -90→0, blur 3px→0, opacity restored
  
  // Pause (0.5s)
  
  // Phase 3: Slow forward flip (0.27s delay per char = 3x slower)
  // - Same as Phase 1 but slower
]
```

### Technical Details

- Use `scope` ref from `useAnimate` as container ref
- Query character spans using `scope.current.querySelectorAll()`
- Leverage `stagger` utility for sequential delays
- Use `at` parameter to chain sequences with pauses
- Set `repeat: Infinity` on the main animation sequence

### Cleanup

- Remove unused `cn` import
- Uncomment and integrate the amber-colored text layer
- Ensure `transform-style: preserve-3d` is maintained on all elements

### To-dos

- [ ] Import useAnimate and useEffect, create scope ref, set up component structure with ref containers
- [ ] Build the complete animation sequence function with all 3 phases, pauses, and infinite loop
- [ ] Uncomment and structure both text layers (zinc and amber) with proper refs and classes for animation targeting
- [ ] Test the animation loop, adjust timing/easing, and remove unused imports