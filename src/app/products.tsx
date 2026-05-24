import { StyleSheet, Text, View } from 'react-native'
import List from '@/components/List'
import { useCallback } from 'react'

const Products = () => {
    const ProductCard = useCallback(({ item }) => {
        return (
            <View style={styles.productCard}>
                <Text>{item.title}</Text>
            </View>
        )
    }, [])

    function EmptyCard({ onRetry }: { onRetry: () => void }) {
        return (
            <View >
                <Text >No data found</Text>
                <Text>Pull down to refresh or tap retry.</Text>
                <Text onPress={onRetry}>
                    Retry
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <List numColumns={2} URL={'https://dummyjson.com/products'} renderItem={ProductCard} ListEmptyComponent={EmptyCard} dataKey={'products'}/>
        </View>
    )
}

export default Products

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    productCard: {
        padding: 20,
        borderWidth: 1,
        borderColor: 'lightgray',
        margin: 10
    }
})