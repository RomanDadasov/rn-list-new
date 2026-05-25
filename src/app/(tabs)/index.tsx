import { Text, View, StyleSheet, TextInput, Button, ScrollView } from "react-native";
import { Image } from 'expo-image';
import { Link, useRouter } from "expo-router";


export default function Index() {
  const router = useRouter()
  
  return (
    <ScrollView>
      <View style={styles.container}>
        <Image style={styles.img} source={{ uri: 'https://reactnative.dev/img/header_logo.svg' }} />
        <Text style={styles.text}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi tenetur recusandae cupiditate molestiae, dolorum pariatur officiis nulla nostrum, est quis ad rem error ducimus modi alias perferendis nesciunt, nobis perspiciatis similique! Aspernatur facere alias sit itaque excepturi necessitatibus, ipsum delectus quia deleniti repellendus! Nesciunt expedita quibusdam ex accusamus sit et quos, veniam tempora facilis deleniti, explicabo aliquam assumenda doloribus, omnis rem vitae ut. Magni, fugit quasi fuga, repellendus odit, officia ut nam sed deserunt quibusdam repellat blanditiis hic alias? Corrupti cum asperiores dignissimos velit tenetur facere quisquam quod inventore perferendis, laboriosam sunt omnis voluptatibus quae reiciendis neque explicabo temporibus ipsum cupiditate fugit alias voluptates? Mollitia, aut recusandae neque laborum cupiditate itaque corporis. Inventore labore cupiditate, vitae similique totam odio quo perferendis, ab placeat quisquam voluptate consectetur suscipit alias eaque quasi nisi! Sint culpa recusandae cum vel eligendi omnis rem nisi fuga nostrum perspiciatis ab, soluta laborum porro exercitationem, sed ducimus!</Text>
        <TextInput style={styles.input} />
        <Button onPress={() => {
          router.push('/gallery')
        }} title="Click" />
        <Link href={'/about'}>Go to About</Link>
        <Link href={'/comments'}>Go to Comments</Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'red'
  },
  img: {
    width: 300,
    height: 300
  },
  input: {
    width: 300,
    borderWidth: 1,
    borderColor: 'black'
  }
});
