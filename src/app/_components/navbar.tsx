"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ShoppingBag } from "lucide-react";

import { useCartStore } from "@/stores/useCartStore";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const Navbar = () => {
  const toggleCart = useCartStore((state) => state.toggleCart);
  const isCartOpen = useCartStore((state) => state.isOpen);
  return (
    <>
      <div className="sticky top-0 left-0 h-20 bg-white dark:bg-black border-b-2 border-orange-400 flex items-center justify-between px-8">
        <div className="flex items-center">
          <h1 className="text-4xl font-bold  dark:text-gray-200 tracking-widest text-orange-400">
            BSISSA
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          <Button>Créer un compte</Button>
          <Button variant="secondary">Se connecter</Button>
          <Button onClick={toggleCart}>
            <ShoppingBag className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={isCartOpen} onOpenChange={toggleCart}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Navbar;
