import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";

type Props = {
  name: string;
  detail: string;
  price: number;
  image: string;
};

export default function ProductCard({ name, detail, price, image }: Props) {
  return (
    <TouchableOpacity className="bg-white p-4 rounded-xl mb-4 shadow">
      <Image
        source={{ uri: image }}
        className="w-full h-40 rounded-lg mb-3"
      />

      <Text className="text-lg font-bold text-gray-800">{name}</Text>
      <Text className="text-gray-500 mt-1">{detail}</Text>

      <Text className="text-xl font-bold text-blue-500 mt-2">
        ฿{price}
      </Text>
    </TouchableOpacity>
  );
}
