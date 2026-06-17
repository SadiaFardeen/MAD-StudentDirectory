import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native"; 
import StudentItem from "@/components/student-item"; 
import { Student, STUDENTS } from "@/data/students"; 
import SearchBar from "@/components/search-bar"; 
import StudentDetail from "@/components/student-detail"; 
import { useState } from "react"; 

export default function HomeScreen() { 
    const [query, setQuery] = useState<string>(""); 
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null); 
    const [activeTab, setActiveTab] = useState<string>("All"); 

    const tabs = ["All", "Computer Science", "Software Engineering"]; 

    const handleSelect = (student: Student) => { 
        setSelectedStudent((prev) => (prev?.id === student.id ? null : student)); 
    }; 

    const filtered = STUDENTS.filter((s) => { 
        const matchesSearch = (
            s.name.toLowerCase().includes(query.toLowerCase()) || 
            s.department.toLowerCase().includes(query.toLowerCase())
        );
        const matchesTab = activeTab === "All" || s.department === activeTab;
        
        return matchesSearch && matchesTab; 
    }); 

    return ( 
        <View style={styles.container}> 
            <View style={styles.titleBar}> 
                <Text style={styles.title}>Student Directory</Text> 
            </View> 

            <View style={styles.tabContainer}>
                {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <TouchableOpacity 
                            key={tab} 
                            style={[styles.tabButton, isActive && styles.activeTabButton]}
                            onPress={() => {
                                setActiveTab(tab);
                                setSelectedStudent(null);
                            }}
                        >
                            <Text style={[styles.tabText, isActive && styles.activeTabText]}>{tab}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <SearchBar value={query} onChangeText={setQuery} /> 

            <FlatList 
                data={filtered} 
                keyExtractor={(item) => item.id} 
                renderItem={({ item }) => (
                    <StudentItem 
                        student={item} 
                        onPress={() => handleSelect(item)} 
                        isSelected={selectedStudent?.id === item.id} 
                    />
                )} 
                ListEmptyComponent={ 
                    <View style={styles.empty}> 
                        <Text style={styles.emptyText}>No students match your criteria</Text> 
                    </View> 
                } 
            /> 

            {selectedStudent && <StudentDetail student={selectedStudent} />} 
        </View> 
    ); 
} 

const styles = StyleSheet.create({ 
    container: { 
        flex: 1, 
        backgroundColor: "#F0F4F8", 
    }, 
    titleContainer: { 
        flexDirection: "row", 
        alignItems: "center", 
        gap: 8, 
    }, 
    stepContainer: { 
        gap: 8, 
        marginBottom: 8, 
    }, 
    reactLogo: { 
        height: 178, 
        width: 290, 
        bottom: 0, 
        left: 0, 
        position: "absolute", 
    }, 
    titleBar: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        paddingHorizontal: 16, 
        paddingVertical: 14, 
        backgroundColor: "#0D1F4E", 
    }, 
    title: { 
        fontSize: 20, 
        fontWeight: "bold", 
        color: "#FFFFFF", 
    }, 
    count: { 
        fontSize: 12, 
        color: "#CCFBF1", 
    }, 
    tabContainer: {
        flexDirection: "row",
        paddingHorizontal: 12,
        paddingVertical: 10,
        gap: 8,
        backgroundColor: "#FFFFFF",
    },
    tabButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: "#F1F5F9",
        alignItems: "center",
        justifyContent: "center",
    },
    activeTabButton: {
        backgroundColor: "#0D9488",
    },
    tabText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#64748B",
    },
    activeTabText: {
        color: "#FFFFFF",
    },
    empty: { 
        padding: 40, 
        alignItems: "center", 
    }, 
    emptyText: { 
        fontSize: 14, 
        color: "#94A3B8", 
    }, 
});