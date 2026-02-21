# Seven-Segment Display Generator

![](images/a.svg)
![](images/b.svg)
![](images/c.svg)

This action generates a seven-segment display as a SVG.

## Inputs

### `text`

**Required** The text to display.

It can only contain the following characters:

```text
0 1 2 3 4 5 6 7 8 9 - *
```

A `*` corresponds to an empty character (no active segments).

### `active-color`

**Optional** The CSS color of the active segments (those that are illuminated). Default `#ff2b24`.

### `inactive-color`

**Optional** The CSS color of the inactive segments. Default based on `active-color`.

### `height`

**Optional** The total height of the SVG (in pixels). Default `100`.

### `spacing`

**Optional** The spacing between the characters. Default `10`.

### `slant`

**Optional** The slant of the characters (in degrees). Default `3`.

### `min-chars`

**Optional** The minimum amount of characters to display. Default `2`.

This is equivalent to left pad the text with `*` (e.g. if `text` is `123`
and `min-chars` is `5`, the text is interpreted as `**123`).

## Output

### `svg`

Your freshly crafted 7-segment display, hot off the forge 🔥

## Example usage

```yaml
- name: Generate display
  uses: elux-io/seven-segment-display-generator@main
  id: my-display
  with:
    text: '4269'

- name: Create SVG file
  run: |
    cat << 'EOF' > display.svg
    ${{ steps.my-display.outputs.svg }}
    EOF
```
