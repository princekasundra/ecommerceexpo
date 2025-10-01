import { Button as RNButton } from 'react-native';

const CustomButton = ({ title, onPress, color = '#007bff' }) => (
  <RNButton title={title} onPress={onPress} color={color} />
);

export default CustomButton;