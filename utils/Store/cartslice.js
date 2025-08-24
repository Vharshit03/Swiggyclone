import {createSlice} from "@reduxjs/toolkit"

const Cart = createSlice({
    name: 'CartSlice',
    initialState:{
        items: [],
        count:0,
        restdata:[],
        menudata:[],
    },
    reducers:{
        EmptyItems:((state)=>{
          state.items = [];
        }),
        AddItems:(state,action)=>{
            state.items.push({...action.payload,quantity:1})
            state.count += 1;
        },
        IncrementItems:(state,action)=>{
           const element = state.items.find(()=> action.payload?.id)
           element.quantity += 1;
           state.count += 1;
        },
        DecrementItems:(state,action)=>{
            const element = state.items.find(()=> action.payload?.id)
            if(element.quantity>1)
            {
                element.quantity -= 1;
                state.count -=1;
            }
            else
            {
                state.items = state.items.filter((val)=> !(val.id==action.payload.id))
                state.count -=1;
            }
        },
        AddrestData:(state,action)=>{
            state.restdata = action.payload;
        },
        AddmenuItems:(state,action)=>{
            state.menudata = action.payload;
        },
        Emptymenu:((state)=>{
            state.menudata=[];
        })
    }
})

export const {AddItems,IncrementItems,DecrementItems,AddrestData,AddmenuItems,Emptymenu} = Cart.actions

export default Cart.reducer;

