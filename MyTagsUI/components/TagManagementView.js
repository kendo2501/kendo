  import React, { useState, useEffect } from "react";
  import {
    StyleSheet,
    TouchableOpacity,
    Text,
    View,
    TextInput,
  } from "react-native";
  import { NavigationContainer } from "@react-navigation/native";
  import { createNativeStackNavigator } from "@react-navigation/native-stack";
  import { useSelector, useDispatch } from "react-redux";
  import { AddNewTag, UpdateTag, Deletetag, SearchTagId } from "../redux/actions/TagAction";  
  import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


  const Stack = createNativeStackNavigator();

  const TagManagementView = () => {
    return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="ViewAll" component={ViewAllTagsView} />
          <Stack.Screen name="Create" component={CreateTagView} />
          <Stack.Screen name="Edit" component={EditTagView} />
          <Stack.Screen name="Search" component={SearchTagById} />

        </Stack.Navigator>
      </NavigationContainer>
    );
  };

  const CreateTagView = ({ navigation }) => {
    const [id, setId] = useState(0);
    const [name, setName] = useState("");

    const dispatch = useDispatch();

    const handleAddNewTag = () => {
      dispatch(AddNewTag({ id: parseInt(id), name }));
      navigation.navigate("ViewAll");
    };

    return (
      <View style={styles.crudContainer}>
        <View style={styles.formContainer}>
          <View style={styles.inputContainerFilled}>
            <TextInput
              placeholder="Tag id"
              placeholderTextColor="gray"
              style={styles.inputFilled}
              onChangeText={(val) => setId(val)}
            />
          </View>
          <View style={styles.inputContainerFilled}>
            <TextInput
              placeholder="Tag name"
              placeholderTextColor="gray"
              style={styles.inputFilled}
              onChangeText={(val) => setName(val)}
            />
          </View>
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleAddNewTag}>
          <Text style={styles.btnTitle}>Save</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const EditTagView = ({ route, navigation }) => {
    const { tag } = route.params;  
    const [name, setName] = useState(tag?.name || ''); 
    const dispatch = useDispatch();


    useEffect(() => {
      if (!tag) {
        navigation.goBack();
      }
    }, [tag, navigation]);

    const handleUpdateTag = () => {
      if (name.trim() === '') {
        alert("Tag name cannot be empty");
        return; 
      }

    
      dispatch(UpdateTag({ ...tag, name }));
      navigation.navigate('ViewAll');
    };
    const handleDeleteTag = () => {
    if(tag){
      dispatch(Deletetag(tag.id));
      navigation.navigate('ViewAll');
    }
  };

    return (
      <View style={styles.crudContainer}>
        <View style={styles.formContainer}>
          <View style={styles.inputContainerFilled}>
            <TextInput
              value={name}
              placeholder="Tag name"
              placeholderTextColor="gray"
              style={styles.inputFilled}
              onChangeText={(val) => setName(val)} 
            />
          </View>
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleUpdateTag}>
          <Text style={styles.btnTitle}>UPDATE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={handleDeleteTag}>
          <Text style={styles.btnTitle}>DELETE</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const SearchTagById = ({ navigation }) => {
  const [searchId, setSearchId] = useState('');
  const dispatch = useDispatch();
  const tagFound = useSelector((state) => state.tags.tagFound);

  const handleSearch = () => {
    const id = parseInt(searchId);
    if (!id) {
      alert("Please enter a valid tag ID");
      return;
    }
    dispatch(SearchTagId(id));
  };

  return (
    <View style={styles.crudContainer}>
      <View style={styles.inputContainerFilled}>
        <TextInput
          placeholder="Enter tag ID"
          placeholderTextColor="gray"
          style={styles.inputFilled}
          onChangeText={(val) => setSearchId(val)}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleSearch}>
        <FontAwesome5 name="search" size={24} color="white" />
      </TouchableOpacity>

      {tagFound ? (
        <View style={styles.tagContainer}>
        
          <Text style={styles.itemText}>{tagFound.name}</Text>
        </View>
      ) : (
        <Text>No result yet</Text>
      )}
    </View>
  );
};

  const ViewAllTagsView = ({ navigation }) => {
    const db = useSelector((state) => state.tags);
    const tags = db?.tags || [];
    
    const handleEditTag = (tag) => {
      navigation.navigate("Edit", { tag });
    };

    return (
      <View style={styles.crudContainer}>
        <View style={styles.listTagsContainer}>
          {tags.length > 0 ? (
            tags.map((item) => (
              <View key={item.id}>
                <TouchableOpacity
                  style={styles.tagContainer}
                  onPress={() => handleEditTag(item)}
                >
                  <Text style={styles.itemText}>{item?.name || "Không tên"}</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text>No tags</Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate("Create")}
        >
          <Text style={styles.btnTitle}>Add New</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate("Search")}
        >
        <FontAwesome5 name="search" size={24} color="white" />
        </TouchableOpacity>

      </View>
      
    );
  };

  export default TagManagementView;

  const styles = StyleSheet.create({
    crudContainer: {
      flex: 1,
      alignItems: "center",
    },
    listTagsContainer: {
      flexDirection: "row",
      justifyContent: "flex-start",
      flexWrap: "wrap",
    },
    tagContainer: {
      height: 45,
      borderColor: "#FF0000",
      borderWidth: 1,
      borderRadius: 45 / 2,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 15,
      margin: 5,
    },
    btn: {
      backgroundColor: "#FF0000",
      width: "80%",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 15,
      borderRadius: 20,
      marginTop: 20,
    },
    btnTitle: {
      color: "#FFF",
    },
    formContainer: {
      width: "100%",
      marginTop: 10,
      alignItems: "center",
    },
    inputContainerFilled: {
      width: "80%",
      flexDirection: "row",
      borderBottomWidth: 2,
      borderColor: "#FF0000",
      padding: 5,
      marginBottom: 10,
    },
    inputFilled: {
      marginLeft: 5,
      fontSize: 20,
      flex: 1,
    },
    itemText: {
      fontSize: 16,
    },
  });
