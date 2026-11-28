import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT } from "@/data/menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Plain https links on purpose: on phones with the app installed, Android App Links /
// iOS Universal Links open these straight in the Zomato or Swiggy app; otherwise the browser.
const ORDER_PLATFORMS = [
  {
    id: "zomato",
    name: "Zomato",
    href: "https://www.zomato.com/fatehpur/martian-pizza-2-fatehpur-locality/order?v=o2",
    color: "#E23744",
    // Brand mark from Simple Icons (CC0), https://simpleicons.org
    path: "M19.615 9.45l-1.258.473-.167.71-.446.021-.115.978h.408l-.211 1.51c-.131.939.036 1.381.865 1.381.488 0 .91-.175 1.135-.297l.145-.9c-.167.083-.436.19-.618.19-.247 0-.276-.13-.225-.488l.189-1.396h.843c.03-.206.131-.877.16-1h-.865zm-3.779 1.002c-.115.002-.236.01-.361.026a3.592 3.592 0 0 0-1.347.432l.26.789c.269-.15.615-.28.978-.326.538-.066.757.1.79.375.014.109.004.199-.005.289l-.014.056a3.46 3.46 0 0 0-1.097-.036c-.518.063-.943.273-1.204.6a1.324 1.324 0 0 0-.225 1.034c.127.583.553.84 1.199.76.45-.055.812-.27 1.076-.63a2.665 2.665 0 0 1-.03.304 1.74 1.74 0 0 1-.072.29l1.244.001a3.657 3.657 0 0 1-.001-.365c.036-.459.118-1.143.247-2.051a2.397 2.397 0 0 0-.002-.59c-.08-.644-.628-.969-1.436-.958zm6.536.063c-1.194 0-2.107 1.067-2.107 2.342 0 .959.552 1.693 1.628 1.693 1.2 0 2.107-1.067 2.107-2.35 0-.95-.538-1.685-1.628-1.685zm-11.777.041c-.538 0-1.12.465-1.52 1.236.102-.504.08-1.076.051-1.198a8.964 8.964 0 0 1-1.287.122 6.9 6.9 0 0 1-.073 1.243l-.167 1.145c-.066.45-.138.969-.211 1.297h1.353c.007-.199.058-.511.094-.786l.116-.786c.095-.511.502-1.114.815-1.114.182 0 .175.176.124.504l-.131.885c-.066.45-.138.969-.211 1.297h1.367c.008-.199.051-.512.088-.786l.116-.786c.094-.512.502-1.114.814-1.114.182 0 .175.168.146.396l-.327 2.29H13l.438-2.609c.095-.649.044-1.236-.676-1.236-.523 0-1.09.443-1.49 1.182.087-.61.036-1.182-.677-1.182zm-4.88.008c-1.177 0-2.08 1.053-2.08 2.312 0 .946.546 1.67 1.608 1.67 1.185 0 2.08-1.052 2.08-2.319 0-.938-.531-1.663-1.607-1.663zm-5.126.091c-.05.39-.102.778-.175 1.13.328-.008.619-.016 1.411-.016l-1.81 1.96-.015.703c.444-.03.997-.039 1.63-.039.566 0 1.134.008 1.497.039.065-.458.13-.763.21-1.137-.275.015-.755.023-1.512.023l1.81-1.969.023-.694c-.437.023-.83.03-1.52.03-.749 0-.975-.007-1.549-.03zm4.988.927c.255 0 .408.228.408.701 0 .687-.276 1.251-.626 1.251-.261 0-.414-.236-.414-.702 0-.694.283-1.25.632-1.25zm16.629 0c.254 0 .407.228.407.701 0 .687-.276 1.251-.625 1.251-.262 0-.415-.236-.415-.702 0-.694.284-1.25.633-1.25zM15.51 12.64c.206-.003.403.024.55.058l-.013.118c-.075.44-.39.881-.848.938-.31.037-.578-.148-.608-.39a.538.538 0 0 1 .114-.41c.117-.159.336-.268.599-.3.069-.009.138-.013.206-.014Z",
  },
  {
    id: "swiggy",
    name: "Swiggy",
    href: "https://www.swiggy.com/city/fatehpur/martian-pizza-krishna-bihari-nagar-peeranpur-rest768411",
    color: "#FC8019",
    path: "M12.034 24c-.376-.411-2.075-2.584-3.95-5.513-.547-.916-.901-1.63-.833-1.814.178-.48 3.355-.743 4.333-.308.298.132.29.307.29.409 0 .44-.022 1.619-.022 1.619a.441.441 0 1 0 .883-.002l-.005-2.939c0-.255-.278-.319-.331-.329-.511-.002-1.548-.006-2.661-.006-2.457 0-3.006.101-3.423-.172-.904-.591-2.383-4.577-2.417-6.819C3.849 4.964 5.723 2.225 8.362.868A8.13 8.13 0 0 1 12.026 0c4.177 0 7.617 3.153 8.075 7.209l.001.011c.084.981-5.321 1.189-6.39.904-.164-.044-.206-.212-.206-.284L13.5 4.996a.442.442 0 0 0-.884.002l.009 3.866a.33.33 0 0 0 .268.32l3.354-.001c1.79 0 2.542.207 3.042.588.333.254.461.739.349 1.37C18.633 16.755 12.273 23.71 12.034 24z",
  },
] as const;

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

interface OrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-filled WhatsApp message, e.g. built from the cart. */
  whatsappMessage?: string;
}

const optionClass =
  "group flex items-center gap-4 rounded-lg border border-border bg-card p-3 pr-4 transition-colors hover:border-primary/40 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const OptionText = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <span className="min-w-0 flex-1">
    <span className="block font-outfit text-lg font-semibold text-foreground">{title}</span>
    <span className="block text-sm text-muted-foreground">{subtitle}</span>
  </span>
);

const Arrow = () => (
  <ArrowUpRight
    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
    aria-hidden="true"
  />
);

const DEFAULT_MESSAGE = "Hi Martian Pizza! I'd like to place an order.";

const OrderDialog = ({ open, onOpenChange, whatsappMessage = DEFAULT_MESSAGE }: OrderDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg bg-background p-5 sm:rounded-lg sm:p-6">
      <DialogHeader className="text-left">
        <p className="text-xs font-bold uppercase text-primary">Ready for takeoff?</p>
        <DialogTitle className="font-outfit text-2xl">Order Martian Pizza</DialogTitle>
        <DialogDescription>Order direct for free delivery, or use your favourite app.</DialogDescription>
      </DialogHeader>

      <div className="mt-1">
        <p className="mb-2 flex flex-wrap items-center justify-between gap-x-3 text-xs font-bold uppercase text-primary">
          <span>Order direct · No app fees</span>
          <span className="font-medium normal-case text-muted-foreground">{CONTACT.hours}</span>
        </p>
        <div className="grid gap-3">
          <a
            href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenChange(false)}
            className={optionClass}
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#25D366]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#fff">
                <path d={WHATSAPP_PATH} />
              </svg>
            </span>
            <OptionText title="Order on WhatsApp" subtitle="Chat with us · free delivery" />
            <Arrow />
          </a>
          <a href={`tel:${CONTACT.phoneE164}`} onClick={() => onOpenChange(false)} className={optionClass}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary" aria-hidden="true">
              <Phone className="h-7 w-7 text-primary-foreground" />
            </span>
            <OptionText title="Call to order" subtitle={`${CONTACT.phoneDisplay} · free delivery`} />
            <Arrow />
          </a>
        </div>
      </div>

      <p className="mt-2 text-xs font-bold uppercase text-primary">Order on an app</p>
      <div className="grid gap-3">
        {ORDER_PLATFORMS.map((platform) => (
          <a
            key={platform.id}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenChange(false)}
            className={optionClass}
          >
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: platform.color }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className={platform.id === "zomato" ? "h-11 w-11" : "h-8 w-8"} fill="#fff">
                <path d={platform.path} />
              </svg>
            </span>
            <OptionText title={`Order on ${platform.name}`} subtitle={`Opens the ${platform.name} app or website`} />
            <Arrow />
          </a>
        ))}
      </div>
    </DialogContent>
  </Dialog>
);

export default OrderDialog;
