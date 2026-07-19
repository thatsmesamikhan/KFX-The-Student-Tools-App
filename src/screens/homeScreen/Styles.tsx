import { StyleSheet } from "react-native";
import { hp } from "../../enums/StyleGuide";

export const styles = StyleSheet.create({
    quickUtilitiesLabel: {
        marginTop: hp('1%')
    },
    utilitiesContainer: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: hp('1.5%')
    }
})