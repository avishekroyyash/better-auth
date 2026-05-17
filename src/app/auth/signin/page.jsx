"use client";
import React from 'react';
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField,InputGroup} from "@heroui/react";
import ThemeSwitch from '@/app/ThemeSwitch';
import { authClient } from '@/lib/auth-client';
import {Eye, EyeSlash} from "@gravity-ui/icons";
import {useState} from "react";

const SignIn = () => {

     const [isVisible, setIsVisible] = useState(false);

     const onSubmit =async(e) =>{
      e.preventDefault();
      const formdata = new FormData(e.currentTarget);
      console.log(formdata,'this is formdata');
      const userData = Object.fromEntries(formdata.entries());
      console.log(userData,'this is UserData');

      const {data,error} = await authClient.signIn.email({
         email : userData.email,
         password: userData.password,
           rememberMe: true,
          callbackURL: "/",
      })
      console.log(data,error,'this is data and error')

        alert(' login succesfully done');
     }

    return (
       <div>
              <ThemeSwitch></ThemeSwitch>
            <h1 className='font-bold text-5xl text-green-800 mb-10 mt-5'>this is Signup page</h1>
           
             <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
      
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
     <TextField className="w-full max-w-[280px]" name="password">
      <Label>Password</Label>
      <InputGroup>
        <InputGroup.Input
          className="w-full max-w-[280px]"
          type={isVisible ? "text" : "password"}
          name='password'
          placeholder='Enter your password'
        />
        <InputGroup.Suffix className="pr-0">
          <Button
            isIconOnly
            aria-label={isVisible ? "Hide password" : "Show password"}
            size="sm"
            variant="ghost"
            onPress={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <Eye className="size-4" /> : <EyeSlash className="size-4" />}
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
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

export default SignIn;