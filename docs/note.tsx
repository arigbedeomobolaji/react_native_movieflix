//!!! components for creating buttons
// 1. TouchableOpacity: is a cousin to react button component and it uses the onPress props
// 2. TouchableHighlight: It allows the component to react to touch in a unique way
// 3. TouchableWithoutFeedback: a clickable buttton without feedback
// ActivityIndicator: Shows a spinner
// Button

/* 
!!!FlatList component: 
perfect for rendering long list of Items that needs to be scrolled. It has additional features like a. Optimized scroll performance b. Item separation
When to use a FlatList ==> for larger lists with smooth scrolling
while for a smaller lists go for Map function
<FlatList
    data={DATA}
    renderItems={({item}) => (
    <View>
    <Text>{item.title}</Text>
    </View>
    )}
    keyExtractor={item => item.id}
>
</FlatList>
*/

/* 
!!! <ScrollView></ScrollView>
It allows you to scroll elements. similar to scroll property of a div in react
*/

/* 
!!! <SafeAreaView></SafeAreaView>
don't work for all screens so we will be using a package called
react-native-safe-area-context which works across all devices
*/

/* 
to display images use the <Image /> component
!!!<Image 
    source={{uri: "......."}}
    style={style.image}
/>


!!! Display image as a background then use
<ImageBackground 
    source={{uri: "......."}}
    style={style.image}
>
<Text>Hello, Image Background</Text>
</ImageBackground>

!!! they support all image formats expect svg so to use svg 

you have to use third party library called "REACT-NATIVE-SVG"


*/

/* 
!!! to use modal in your app import <Modal></Modal>
<Modal 
visible={true}
animationType="slide"
onRequestClose={() => 'Modal closed)}
>
    <View>
        <Text>This is Modal</Text>
    </View>
</Modal>

*/

// There's also an Alert component
// To create toggle use <Switch></Switch>
// <StatusBar></StatusBar> : use the one from expo

/* 
!!! customize app logo and title 
Do that customization under app.json
logo ==> "icon", "android ==> adaptiveIcon ==> foregroundImage", "web ==> favicon", "plugins  ==> expo-splash-screen  ==> image"
title ==> app.json then edit "name" to the titke you want to give your app


*/
