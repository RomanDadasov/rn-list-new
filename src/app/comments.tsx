import { StyleSheet, Text, View } from "react-native";
import { useCallback } from "react";
import List from "@/components/List";

export default function Comments() {

  const CommentCard = useCallback(({ item }: { item: any }) => {
    return (
      <View style={styles.card}>
        <Text style={styles.body}>{item.body}</Text>

        <View style={styles.footer}>
          <Text style={styles.username}>
            @{item.user.username}
          </Text>

          <Text style={styles.post}>
            Post ID: {item.postId}
          </Text>
        </View>
      </View>
    );
  }, []);

  function EmptyComments({ onRetry }: { onRetry: () => void }) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No comments found</Text>

        <Text style={styles.emptySubtitle}>
          Pull down to refresh or tap retry.
        </Text>

        <Text style={styles.retryButton} onPress={onRetry}>
          Retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <List
        URL="https://dummyjson.com/comments"
        renderItem={CommentCard}
        ListEmptyComponent={EmptyComments}
        dataKey="comments"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 10,
  },

  body: {
    fontSize: 16,
    color: "#222",
    lineHeight: 22,
  },

  footer: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },

  username: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#007AFF",
  },

  post: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 16,
  },

  retryButton: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "bold",
  },
});