import { View } from 'react-native';


type TCardProps = {
  className?: string;
  children: React.ReactNode;
}
export const Card = ({ children, className = '' }: TCardProps) => {


  return (
    <View
      className={`bg-paper p-4 rounded-xl border border-white/10 gap-1 ${className}`}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      {children}
    </View>
  );
}