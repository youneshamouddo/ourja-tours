import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../redux/slices/titleSlice';

export default function Resirvations() {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(setTitle("Liste des resirvations"));
    },[])
  return (
    <div>Resirvations</div>
  )
}
