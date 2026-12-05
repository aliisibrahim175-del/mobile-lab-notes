import { Pressable, View, Text } from "react-native";

export default function NoteItem({ title, done, onPress, onLongPress }) {
  return (
    <Pressable
      className="bg-white rounded-xl px-4 py-4 mb-3 flex-row items-center"
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <View className={done ? "w-5 h-5 rounded-full bg-green-600 mr-3" :
        "w-5 h-5 rounded-full border-2 border-gray-300 mr-3"} />
      <Text className={done ? "text-base text-gray-400 line-through" :
        "text-base text-gray-900"}>{title}</Text>
    </Pressable>
  );
}
