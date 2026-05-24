import { StyleSheet, Text, View } from 'react-native'
import { useCallback } from 'react'
import List from '@/components/List'

const Gallery = () => {

  function EmptyUsers({ onRetry }: { onRetry: () => void }) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No data found</Text>
        <Text style={styles.emptySubtitle}>Pull down to refresh or tap retry.</Text>
        <Text style={styles.retryButton} onPress={onRetry}>
          Retry
        </Text>
      </View>
    );
  }

  function UserRow({ user }: { user: any }) {
    return (
      <View style={styles.row}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.meta}>@{user.username}</Text>
        <Text style={styles.meta}>{user.email}</Text>
        <Text style={styles.meta}>{user.phone}</Text>
      </View>
    );
  }

  const renderItem = useCallback(({ item }: { item: any }) => {
    return <UserRow user={item} />;
  }, []);

  const URL = "https://dummyjson.com/users";


  return (
    <View style={styles.container}>
      <List URL={URL} renderItem={renderItem} ListEmptyComponent={EmptyUsers} dataKey={'users'}/>
    </View>
  )
}

export default Gallery

const styles = StyleSheet.create({
  container: {flex: 1}
})