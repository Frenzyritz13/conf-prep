import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useDebounce } from '../../hooks/useDebounce';
import { theme } from '../../theme';
import { ConceptBadge } from '../xray/ConceptBadge';

/** Conference name search. Debounced so one pause in typing means one request. */
export function SearchForm({ onQuery }: { onQuery: (q: string) => void }) {
  const [text, setText] = useState('');
  const debounced = useDebounce(text, 350);

  // TODO: fire onQuery(debounced) via effect once the API client is wired.
  void debounced;
  void onQuery;

  return (
    <>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Conference name, e.g. KubeCon"
        placeholderTextColor={theme.color.textMuted}
        style={styles.input}
        autoCorrect={false}
      />
      <ConceptBadge label="debounce 350ms" />
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.md,
    color: theme.color.text,
    padding: theme.space.md,
    fontSize: 16,
  },
});
