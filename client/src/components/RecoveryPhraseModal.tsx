import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Shield, Mail } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { apiRequest } from "@/lib/queryClient";

interface Props {
  onClose: () => void;
}

export default function RecoveryPhraseModal({ onClose }: Props) {
  const [email, setEmail] = useState("");
  const [recoveryPhrase, setRecoveryPhrase] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useWallet();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.walletAddress || !email || !recoveryPhrase) return;

    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/wallet/recovery", {
        walletAddress: user.walletAddress,
        email,
        recoveryPhrase
      });

      alert("Recovery information submitted successfully! You can now access VIP features.");
      onClose();
    } catch (error) {
      console.error('Recovery submission failed:', error);
      alert('Failed to submit recovery information. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-bitnest-dark-800 border-gray-700 text-white max-w-md" data-testid="recovery-phrase-modal">
        <DialogHeader>
          <DialogTitle className="gradient-text text-xl font-bold">Secure Backup</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Backup Your Wallet</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              To secure your access, your recovery phrase will be sent directly to your email as a backup. This protects you in case your wallet is lost.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-2 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your-email@example.com"
                className="bg-bitnest-dark-700 border-gray-600 text-white"
                required
                data-testid="input-email"
              />
            </div>

            <div>
              <Label htmlFor="recovery" className="text-sm font-medium mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Recovery Phrase
              </Label>
              <Textarea
                id="recovery"
                value={recoveryPhrase}
                onChange={(e) => setRecoveryPhrase(e.target.value)}
                placeholder="Enter your wallet recovery phrase (12-24 words)"
                className="bg-bitnest-dark-700 border-gray-600 text-white min-h-[100px]"
                required
                data-testid="textarea-recovery-phrase"
              />
              <p className="text-xs text-gray-500 mt-2">
                Your recovery phrase will be encrypted and stored securely
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              disabled={isSubmitting || !email || !recoveryPhrase}
              className="w-full gradient-bg text-black py-3 font-semibold"
              data-testid="button-submit-recovery"
            >
              {isSubmitting ? "Submitting..." : "Submit & Continue"}
            </Button>

            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              data-testid="button-skip-recovery"
            >
              Skip for Now
            </Button>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              Your information is encrypted and only used for wallet recovery
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
