import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './button';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from './dialog';
import { Tabs, TabsList, TabsTrigger } from './tabs';
describe('shared control accessibility',()=>{
 it('keeps small buttons and tabs at the 44px base size',()=>{
  render(<><Button size="sm">Small</Button><Tabs defaultValue="one"><TabsList><TabsTrigger value="one">One</TabsTrigger></TabsList></Tabs></>);
  expect(screen.getByRole('button',{name:'Small'}).className).toContain('min-h-11');
  expect(screen.getByRole('tab').className).toContain('min-h-11');
 });
 it('provides a named close control and Escape dismissal',()=>{
  render(<Dialog><DialogTrigger>Open</DialogTrigger><DialogContent><DialogTitle>Test dialog</DialogTitle><Button>Inside</Button></DialogContent></Dialog>);
  fireEvent.click(screen.getByRole('button',{name:'Open'}));
  const close=screen.getByRole('button',{name:'Close'});expect(close.className).toContain('h-11');
  fireEvent.keyDown(close,{key:'Escape'});expect(screen.queryByRole('dialog')).toBeNull();
 });
});
