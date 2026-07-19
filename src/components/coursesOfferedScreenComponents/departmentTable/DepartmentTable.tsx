import { StyleSheet, View } from 'react-native'
import React from 'react'
import { DataTable } from 'react-native-paper'
import { COLORS, FONT, hp } from '../../../enums/StyleGuide'
import { Label } from '../../../commons'

const DepartmentTable = ({
    department,
    programs,
    startIndex,
}: {
    department: string
    programs: string[]
    startIndex: number
}) => (
    <View style={styles.deptBlock}>
        <View style={styles.deptHeader}>
            <Label label={department} style={styles.deptTitle} />
            <View style={styles.deptBadge}>
                <Label label={programs.length.toString()} style={styles.deptBadgeText} />
            </View>
        </View>

        <DataTable style={styles.dataTable}>
            <DataTable.Header style={styles.tableHeader}>
                <DataTable.Title style={styles.colNo}>
                    <Label label='#' style={styles.headerText} />
                </DataTable.Title>
                <DataTable.Title style={styles.colProgram}>
                    <Label label='Program' style={styles.headerText} />
                </DataTable.Title>
            </DataTable.Header>

            {programs.map((prog, idx) => (
                <DataTable.Row
                    key={prog}
                    style={[styles.tableRow, idx % 2 === 0 ? styles.rowEven : styles.rowOdd]}
                >
                    <DataTable.Cell style={styles.colNo}>
                        <Label
                            //@ts-ignore
                            label={startIndex + idx + 1} style={styles.indexText} />
                    </DataTable.Cell>
                    <DataTable.Cell style={styles.colProgram}>
                        <Label label={prog} style={styles.programText} />
                    </DataTable.Cell>
                </DataTable.Row>
            ))}
        </DataTable>
    </View>
)

export default DepartmentTable

const styles = StyleSheet.create({
    deptBlock: {
        marginHorizontal: 14,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        overflow: 'hidden',
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: hp('1%')
    },
    deptHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 11,
        backgroundColor: COLORS.darkBlue,
        gap: 10,
    },
    deptTitle: {
        flex: 1,
        color: COLORS.white,
        fontSize: 13,
        fontFamily: FONT.semiBold,
        letterSpacing: 0.3,
    },
    deptBadge: {
        backgroundColor: COLORS.light_blue,
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    deptBadgeText: {
        color: COLORS.darkBlue,
        fontSize: 11,
        fontWeight: '700',
    },
    dataTable: {
        backgroundColor: COLORS.white,
    },
    tableHeader: {
        backgroundColor: COLORS.light_blue,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.darkBlue,
        minHeight: 36,
    },
    headerText: {
        fontSize: 11,
        fontFamily: FONT.semiBold,
        color: COLORS.grey3,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    },
    tableRow: {
        minHeight: 40,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.light_blue,
    },
    rowEven: {
        backgroundColor: COLORS.white,
    },
    rowOdd: {
        backgroundColor: '#F9FAFB',
    },
    colNo: {
        flex: 0.15,
        justifyContent: 'center',
    },
    colProgram: {
        flex: 0.85,
        justifyContent: 'center',
    },
    indexText: {
        color: COLORS.darkBlue,
        fontSize: 11,
        fontFamily: FONT.medium,
    },
    programText: {
        color: COLORS.black,
        fontSize: 13,
        fontFamily: FONT.semiBold,
        lineHeight: 18,
        flexShrink: 1,
    },
})