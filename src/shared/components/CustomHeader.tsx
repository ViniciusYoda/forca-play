import { NativeStackHeaderProps } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { theme } from '../themes/Theme';



export const CustomHeader = ({ back, options, navigation }: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();


  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: theme.colors.background,
        borderBottomColor: 'rgba(255,255,255,0.08)',
        borderBottomWidth: 1,
      }}
    >

      <View className='m-2 px-3 h-12 flex-row items-center justify-center'>
        {back && (
          <TouchableOpacity
            className='absolute left-2'
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons
              size={24}
              name='arrow-back'
              color={theme.colors.text}
            />
          </TouchableOpacity>
        )}

        <Text className='text-text font-bold'>
          {options.title}
        </Text>
      </View>

    </View>
  );
}