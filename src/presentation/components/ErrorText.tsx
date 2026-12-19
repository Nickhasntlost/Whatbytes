import { Text } from 'react-native-paper';

interface ErrorTextProps {
  message: string | null;
}

export function ErrorText({ message }: ErrorTextProps) {
  if (!message) {
    return null;
  }

  return (
    <Text style={{ color: '#b00020', marginBottom: 12 }}>
      {message}
    </Text>
  );
}
