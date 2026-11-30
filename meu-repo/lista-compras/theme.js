export const palette = {
  ink: '#23312d', muted: '#738078', green: '#24634e', pale: '#edf4ed',
  canvas: '#f5f7f2', white: '#ffffff', line: '#e5eae3', orange: '#d4773d',
};

export const theme = {
  lightColors: { primary: palette.green, secondary: palette.orange, background: palette.canvas, white: palette.white, black: palette.ink, grey0: palette.ink, grey3: palette.muted, grey5: palette.line },
  mode: 'light',
  components: {
    Button: { raised: false, titleStyle: { fontWeight: '700' }, containerStyle: { borderRadius: 16 } },
    Card: { containerStyle: { borderRadius: 20, borderWidth: 0, marginHorizontal: 0, padding: 18 } },
    Input: { inputContainerStyle: { borderBottomWidth: 0, backgroundColor: palette.white, borderRadius: 14, paddingHorizontal: 12 }, containerStyle: { paddingHorizontal: 0 } },
  },
};
