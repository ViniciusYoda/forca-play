import { Dimensions, Text, TouchableOpacity, View } from 'react-native';

import { theme } from '../../themes/Theme';


type TKeyboardProps = {
  disabled: boolean;
  wrongGuesses: string[];
  correctGuesses: string[];
  onSelect(letter: string): void;
}
export const Keyboard = ({ correctGuesses, onSelect, wrongGuesses, disabled }: TKeyboardProps) => {
  const keySize = Math.min(36, Math.floor((Dimensions.get('window').width - 68) / 10));

  return (
    <View className='gap-2 items-center'>
      <View className='flex-row gap-1'>
        {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((letter) => (
          <TouchableOpacity
            key={letter}
            onPress={() => onSelect(letter)}
            className='bg-paper rounded-lg justify-center'
            disabled={disabled || correctGuesses.includes(letter) || wrongGuesses.includes(letter)}
            style={{
              width: keySize,
              height: keySize,
              opacity: disabled ? 0.5 : undefined,
              backgroundColor: correctGuesses.includes(letter)
                ? theme.colors.correct
                : wrongGuesses.includes(letter)
                  ? theme.colors.wrong
                  : theme.colors.paper
            }}
          >
            <Text className='text-text font-bold text-2xl text-center uppercase'>
              {letter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View className='flex-row gap-1'>
        {['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].map((letter) => (
          <TouchableOpacity
            key={letter}
            onPress={() => onSelect(letter)}
            className='bg-paper rounded-lg justify-center'
            disabled={disabled || correctGuesses.includes(letter) || wrongGuesses.includes(letter)}
            style={{
              width: keySize,
              height: keySize,
              opacity: disabled ? 0.5 : undefined,
              backgroundColor: correctGuesses.includes(letter)
                ? theme.colors.correct
                : wrongGuesses.includes(letter)
                  ? theme.colors.wrong
                  : theme.colors.paper
            }}
          >
            <Text className='text-text font-bold text-2xl text-center uppercase'>
              {letter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View className='flex-row gap-1'>
        {['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((letter) => (
          <TouchableOpacity
            key={letter}
            onPress={() => onSelect(letter)}
            className='bg-paper rounded-lg justify-center'
            disabled={disabled || correctGuesses.includes(letter) || wrongGuesses.includes(letter)}
            style={{
              width: keySize,
              height: keySize,
              opacity: disabled ? 0.5 : undefined,
              backgroundColor: correctGuesses.includes(letter)
                ? theme.colors.correct
                : wrongGuesses.includes(letter)
                  ? theme.colors.wrong
                  : theme.colors.paper
            }}
          >
            <Text className='text-text font-bold text-2xl text-center uppercase'>
              {letter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}