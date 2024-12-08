import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setStep } from '../../redux/slices/resirvationSlice';

export default function SecondStep() {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(setStep(2));
    },[])
  return (
    <div>SecondStep</div>
  )
}
