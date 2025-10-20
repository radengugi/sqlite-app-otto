import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff'
  },
  list: { 
    padding: 16
  },
  item: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    elevation: 2,
  },
  flex: { 
    flexDirection: 'row',
    paddingTop: 12,
  },
  itemText: { 
    flex: 1
  },
  itemName: { 
    fontSize: 16,
    fontWeight: 'bold'
  },
  itemDesc: { 
    fontSize: 14, color: '#666'
  },
  itemActions: { 
    flexDirection: 'row',
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginLeft: 8,
    maxHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
  },
  editBtn: { 
    backgroundColor: '#4CAF50'
  },
  delBtn: { 
    backgroundColor: '#f44336'
  },
  btnText: { 
    color: '#fff',
    fontWeight: 'bold'
  },
  emptyText: { 
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#888'
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 28},
});

export default styles;