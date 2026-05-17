"use client";
import React from 'react';
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import ThemeSwitch from '@/app/ThemeSwitch';
import { authClient } from '@/lib/auth-client';

const SignupPage = () => {
   
      const onSubmit = async(e) => {
      e.preventDefault();
       const formdata = new FormData(e.currentTarget);
       console.log(formdata,'this is formdata');
       const name = formdata.get('name');
       const email = formdata.get('email')
       const password = formdata.get('password')
       const userdata = {
        name,
        email,
        password 
       };
       console.log(userdata,'this is data ')
       const {data,error} = await authClient.signUp.email({
        name : userdata.name,
        email : userdata.email,
        password : userdata.password
       });
       console.log(data, error,'this is db data store')
    alert('Form submitted with succesfully');
 };
    

    return (
        <div>
              <ThemeSwitch></ThemeSwitch>
            <h1 className='font-bold text-5xl text-green-800 mb-10 mt-5'>this is Signup page</h1>
           
             <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
      
       <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input  name="name" placeholder="Enter name" />
            <FieldError />
          </TextField>
      <TextField
        isRequired
        name="email"
        type="email"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label>Email</Label>
        <Input name="email" placeholder="abc@gmail.com" />
        <FieldError />
      </TextField>
      <TextField
        isRequired
        minLength={8}
        name="password"
        type="password"
        validate={(value) => {
          if (value.length < 8) {
            return "Password must be at least 8 characters";
          }
          if (!/[A-Z]/.test(value)) {
            return "Password must contain at least one uppercase letter";
          }
          if (!/[0-9]/.test(value)) {
            return "Password must contain at least one number";
          }
          return null;
        }}
      >
        <Label> Password</Label>
        <Input  name="password" placeholder="Enter your password" />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          <Check />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
    </Form>
        </div>
    );
};

export default SignupPage;