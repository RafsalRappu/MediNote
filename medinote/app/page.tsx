'use client';

import Button from '@mui/material/Button';
import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { increment, decrement } from '../lib/features/counterSlice';

export default function Home() {
  const value = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
  <>
  </>
  );
}