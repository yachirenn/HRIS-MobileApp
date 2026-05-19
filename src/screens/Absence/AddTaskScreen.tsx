import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParams } from "../../navigation/AppStack";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { useCallback, useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import client from '../../api/client';
import Ionicons from "@react-native-vector-icons/ionicons";


type Props = NativeStackScreenProps<AppStackParams, 'AddTask'>;

export default function AddTaskScreen({ route, navigation }: Props) {
    const { data } = route.params
    const [isFetch, setIsFetch] = useState(false)
    const [errorMessage, setErrorMessage] = useState<any>(null)
    const [tasksCategory, setTaskCategory] = useState<any[]>([])
    const [forms, setForms] = useState([
        { id: Date.now().toString(), judul: '', deskripsi: '', kategori: '', kategoriId: '', isOpen: false, isSaved: false }
    ])

    const handleAddForm = () => {
        const newForm = {
            id: Date.now().toString(),
            judul: '',
            deskripsi: '',
            kategori: '',
            kategoriId: '',
            isOpen: false,
            isSaved: false
        };
        setForms([...forms, newForm]);
    };

    const handleInputChange = (id: string, field: string, value: any) => {
        const updatedForms = forms.map(form => {
            if (form.id === id) {
                return { ...form, [field]: value };
            }
            return form;
        });
        setForms(updatedForms);
    };

    const handleToggleDropdown = (id: string) => {
        const updatedForms = forms.map(form => {
            if (form.id === id) {
                return { ...form, isOpen: !form.isOpen };
            }
            return { ...form, isOpen: false };
        });
        setForms(updatedForms);
    };

    const handleSelectCategory = (id: string, categoryItem: any) => {
        const updatedForms = forms.map(form => {
            if (form.id === id) {
                return {
                    ...form,
                    kategori: categoryItem.name,
                    kategoriId: categoryItem.id,
                    isOpen: false
                };
            }
            return form;
        });
        setForms(updatedForms);
    };

    const handleRemoveForm = (id: string) => {
        if (forms.length > 1) {
            const filteredForms = forms.filter(form => form.id !== id);
            setForms(filteredForms);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getTaksCategory();
        }, [])
    );

    const getTaksCategory = async () => {
        try {
            const token = await AsyncStorage.getItem('token');

            const response = await client.get(
                '/member/category-tasks',
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json',
                    },
                }
            );
            const data = response.data.data
            setTaskCategory(data)
            return response.data;
        } catch (error: any) {
            if (error.response) {
                const errorData = error.response.data.data
                if (!errorData || errorData.length === 0) {
                    const placeholderData = [
                        { id: 'empty', name: 'Tidak terdapat kategori' }
                    ];
                    setTaskCategory(placeholderData);
                }
                console.error('Server error during attendance:', error.response.data);
            } else if (error.request) {
                console.error('Network Error (No Response):', error.request);
            } else {
                console.error('Error:', error.message);
            }
        }
    }

    const submitTasks = async () => {
        const emptyForm = forms.some(
            (form) => !form.judul.trim() || !form.deskripsi.trim() || !form.kategoriId
        )
        if (emptyForm) {
            setErrorMessage('Harap isi semua data dengan lengkap.');
            return;
        }
        setIsFetch(true)
        try {
            const payload = {
                tasks: forms.map(form => ({
                    category_id: form.kategoriId,
                    title: form.judul,
                    location: "Kantor",
                    description: form.deskripsi
                }))
            };

            if (__DEV__) {
                console.log('Sending Payload:', JSON.stringify(payload, null, 2));
            }

            const token = await AsyncStorage.getItem('token');
            const response = await client.post(
                '/member/attendance/' + data.id + '/tasks',
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json',
                    },
                }
            );

            if (response.status >= 200 && response.status < 300) {
                navigation.replace('Absence')
            }
        } catch (error: any) {
            if (error.response) {
                console.error('Server Error:', error.response.data);
                setErrorMessage(error?.response?.data?.message)
            } else {
                console.error('Network/Request Error:', error.message);
            }
        } finally {
            setIsFetch(false)
        }
    };

    useEffect(() => {
        if (!errorMessage) return
        const timeout = setTimeout(() => {
            setErrorMessage(null)
        }, 3000)
        return () => clearTimeout(timeout)
    }, [errorMessage])

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "padding"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}>
                <View style={{
                    flexDirection: 'row',
                    paddingVertical: 30,
                    alignItems: 'center',
                    position: 'relative',
                    width: '100%'
                }}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{ zIndex: 1 }} >
                        <Ionicons name="arrow-back" size={22} color="#199E76" />
                    </TouchableOpacity>

                    <View style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Text style={{ fontSize: 18, color: '#199E76', fontWeight: '600' }}>
                            Tambah Tugas
                        </Text>
                    </View>
                </View>
                <ScrollView
                    contentContainerStyle={{ paddingBottom: 24 }}
                    keyboardShouldPersistTaps="handled">
                    {forms.map((form) => (
                        <View key={form.id} style={[styles.card, { zIndex: form.isOpen ? 999 : 1 }]}>
                            <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Kategori</Text>
                            <View style={{ zIndex: 10, marginBottom: 10 }}>
                                <TouchableOpacity
                                    style={[
                                        styles.dropdownTrigger,
                                        form.isSaved && styles.inputDisabled
                                    ]}
                                    activeOpacity={0.8}
                                    disabled={form.isSaved}
                                    onPress={() => handleToggleDropdown(form.id)}>
                                    <Text style={[
                                        styles.triggerText,
                                        form.kategori ? { color: '#333' } : { color: '#B7B7B7' }
                                    ]}>
                                        {form.kategori ? form.kategori : "Kategori"}
                                    </Text>
                                    <Text style={styles.arrowIcon}>{form.isOpen ? '▲' : '▼'}</Text>
                                </TouchableOpacity>

                                {form.isOpen && (
                                    <View style={styles.dropdownBox}>
                                        {tasksCategory.map((item, catIndex) => {
                                            const isSelected = form.kategoriId === item.id;
                                            const isEmptyPlaceholder = item.id === 'empty';
                                            return (
                                                <View key={item.id || catIndex}>
                                                    <TouchableOpacity
                                                        style={styles.categoryItem}
                                                        disabled={isEmptyPlaceholder}
                                                        onPress={() => handleSelectCategory(form.id, item)}>
                                                        <Text style={[
                                                            styles.categoryText,
                                                            isSelected && styles.categoryTextActive
                                                        ]}>
                                                            {item.name}
                                                        </Text>
                                                    </TouchableOpacity>
                                                    {catIndex < tasksCategory.length - 1 && <View style={styles.separator} />}
                                                </View>
                                            );
                                        })}
                                    </View>
                                )}
                            </View>

                            <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Judul</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Contoh: Sistem Satu Integritas"
                                placeholderTextColor="#B7B7B7"
                                value={form.judul}
                                onChangeText={(text) => handleInputChange(form.id, 'judul', text)}
                                editable={!form.isSaved}
                                maxLength={100}
                            />

                            <Text style={{ fontSize: 12, color: '#6C7278', fontWeight: '500', marginBottom: 10 }}>Deskripsi</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Contoh: Sistem Satu Integritas"
                                placeholderTextColor="#B7B7B7"
                                value={form.deskripsi}
                                onChangeText={(text) => handleInputChange(form.id, 'deskripsi', text)}
                                editable={!form.isSaved}
                                multiline={true}
                                numberOfLines={4}
                                maxLength={500} />

                            {forms.length > 1 && (
                                <TouchableOpacity
                                    onPress={() => handleRemoveForm(form.id)}
                                    style={{
                                        backgroundColor: '#EB4335',
                                        borderRadius: 8,
                                        paddingHorizontal: 12,
                                        paddingVertical: 10,
                                        marginLeft: 'auto'
                                    }}>
                                    <Text style={{ color: '#FFFFFF' }}>Hapus</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    ))}

                    <TouchableOpacity style={{
                        borderWidth: 1,
                        borderColor: '#199E76',
                        borderRadius: 8,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingVertical: 15
                    }} onPress={handleAddForm}>
                        <Text style={{ fontSize: 14, color: '#0C513C', fontWeight: '500', marginRight: 10 }}>+</Text>
                        <Text style={{ fontSize: 14, color: '#0C513C', fontWeight: '500' }}>Tambah Tugas Lain</Text>
                    </TouchableOpacity>
                </ScrollView>
                <TouchableOpacity style={{ marginVertical: 24 }}
                    disabled={isFetch}
                    onPress={() => submitTasks()}>
                    <LinearGradient
                        colors={['#199E76', '#AED63B']}
                        style={{ padding: 14, borderRadius: 10 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}>
                        {isFetch ?
                            <View style={{ width: '100%' }}>
                                <ActivityIndicator color={'#FFFFFF'} style={{ alignSelf: 'center' }} />
                            </View>
                            :
                            <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFFFFF', textAlign: 'center' }}>
                                Simpan
                            </Text>
                        }
                    </LinearGradient>
                </TouchableOpacity>
                {errorMessage &&
                    <View style={{ backgroundColor: '#E03736', borderRadius: 8, position: 'absolute', bottom: 24, paddingVertical: 15, width: '100%' }}>
                        <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFFFFF', textAlign: 'center' }}>
                            {errorMessage}
                        </Text>
                    </View>
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24
    },
    card: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        padding: 15,
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
    },
    actionText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: '#000000',
        marginBottom: 15,
        backgroundColor: '#FFFFFF',
    },
    dropdownTrigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    triggerText: {
        fontSize: 14,
        flex: 1,
    },
    arrowIcon: {
        color: '#757575',
        fontSize: 10,
        marginLeft: 10
    },
    inputDisabled: {
        backgroundColor: '#F5F5F5',
        color: '#888888',
        borderColor: '#EEEEEE',
    },
    dropdownBox: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        zIndex: 9999,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
    },
    categoryItem: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
    },
    separator: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginHorizontal: 16,
    },
    categoryText: {
        fontSize: 14,
        color: '#333333',
    },
    categoryTextActive: {
        color: '#199E76',
        fontWeight: 'bold',
    },
});