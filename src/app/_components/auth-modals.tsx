"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "../_trpc/client";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";

interface AuthModalsProps {
  signInTrigger: React.ReactNode;
  registerTrigger: React.ReactNode;
}

export function AuthModals({
  signInTrigger,
  registerTrigger,
}: AuthModalsProps) {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  // Trpc mutations
  const { mutate: createAccount, isPending: registerLoading } =
    trpc.auth.register.useMutation({
      onSuccess: (data) => {
        console.log("Account created:", data);
        // Automatically sign in after registration
        signIn("credentials", {
          email: registerData.email,
          password: registerData.password,
          redirect: false,
        });
        setIsRegisterOpen(false);
        // TODO: Implement toast notification and redirect logic
      },
    });

  // Form State
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [registerData, setRegisterData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Clear form data when modals close
  const handleSignInClose = (open: boolean) => {
    setIsSignInOpen(open);
    if (!open) {
      setLoginData({ email: "", password: "" });
    }
  };

  const handleRegisterClose = (open: boolean) => {
    setIsRegisterOpen(open);
    if (!open) {
      setRegisterData({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    signIn("credentials", {
      email: loginData.email,
      password: loginData.password,
      redirect: false,
    });
    console.log("Sign in data:", loginData);
    setIsSignInOpen(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic password confirmation validation
    if (registerData.password !== registerData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    // TODO: Implement registration logic
    createAccount({
      firstname: registerData.firstname,
      lastname: registerData.lastname,
      email: registerData.email,
      password: registerData.password,
    });
  };

  return (
    <>
      {/* Sign In Modal */}
      <Dialog open={isSignInOpen} onOpenChange={handleSignInClose}>
        <DialogTrigger asChild>{signInTrigger}</DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-orange-400 text-2xl">
              Se connecter
            </DialogTitle>
            <DialogDescription>
              Connectez-vous à votre compte pour accéder à vos commandes et
              préférences.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signin-email">Email</Label>
              <Input
                id="signin-email"
                type="email"
                placeholder="votre@email.com"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signin-password">Mot de passe</Label>
              <Input
                id="signin-password"
                type="password"
                placeholder="••••••••"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                required
              />
            </div>
            <div className="flex justify-between items-center pt-4">
              <Button className="w-full" type="submit" variant="default">
                Se connecter
              </Button>
            </div>
            <div className="text-center pt-2">
              <button
                type="button"
                className="text-sm text-orange-400 hover:underline"
                onClick={() => {
                  handleSignInClose(false);
                  setIsRegisterOpen(true);
                }}
              >
                Pas de compte ? Créer un compte
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Register Modal */}
      <Dialog open={isRegisterOpen} onOpenChange={handleRegisterClose}>
        <DialogTrigger asChild>{registerTrigger}</DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-orange-400 text-2xl">
              Créer un compte
            </DialogTitle>
            <DialogDescription>
              Créez votre compte pour commencer vos achats et suivre vos
              commandes.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="register-firstname">Prénom</Label>
                <Input
                  id="register-firstname"
                  type="text"
                  placeholder="Votre prénom"
                  value={registerData.firstname}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      firstname: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-lastname">Nom</Label>
                <Input
                  id="register-lastname"
                  type="text"
                  placeholder="Votre nom"
                  value={registerData.lastname}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      lastname: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-email">Email</Label>
              <Input
                id="register-email"
                type="email"
                placeholder="votre@email.com"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-password">Mot de passe</Label>
              <Input
                id="register-password"
                type="password"
                placeholder="••••••••"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-confirm-password">
                Confirmer le mot de passe
              </Label>
              <Input
                id="register-confirm-password"
                type="password"
                placeholder="••••••••"
                value={registerData.confirmPassword}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    confirmPassword: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="flex justify-between items-center pt-4">
              <Button className="w-full" type="submit" variant="default">
                {registerLoading ? (
                  <Loader2 className="animate-spin text-orange-400" />
                ) : (
                  "Créer le compte"
                )}
              </Button>
            </div>
            <div className="text-center pt-2">
              <button
                type="button"
                className="text-sm text-orange-400 hover:underline"
                onClick={() => {
                  handleRegisterClose(false);
                  setIsSignInOpen(true);
                }}
              >
                Déjà un compte ? Se connecter
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
