"use client";

import Link from "next/link";
import { useDictionary } from "@/components/DictionaryProvider";
import { mockUser, mockOrders, mockHardware, mockLicenses, mockSubscription } from "@/lib/mockAccountData";

export default function AccountDashboardPage() {
  const dict = useDictionary();

  // Stats calculations
  const activeWarranties = mockHardware.filter(h => h.warrantyStatus === 'Active').length;
  const activeLicenses = mockLicenses.filter(l => l.status === 'Active').length;
  const totalOrders = mockOrders.length;

  const isEn = dict?.navigation?.my_account === 'My Account';

  const t = {
    welcome: isEn ? `Welcome back, ${mockUser.name}` : `Hola, ${mockUser.name}`,
    clientActive: isEn ? "Client Account Active" : "Cuenta de Cliente Activa",
    activeHw: isEn ? "Active Hardware" : "Hardware Activo",
    underWarranty: isEn ? "under warranty" : "en garantía",
    licenses: isEn ? "Software Licenses" : "Licencias de Software",
    activeOp: isEn ? "active & operational" : "activas y operativas",
    ordersPlaced: isEn ? "Orders Placed" : "Pedidos Realizados",
    viewHistory: isEn ? "View history" : "Ver historial",
    maintSupport: isEn ? "Maintenance Support" : "Soporte de Mantenimiento",
    nextCheckup: isEn ? "Next checkup: Scheduled" : "Próxima revisión: Programada",
    recentOrders: isEn ? "Recent Orders" : "Pedidos Recientes",
    seeAll: isEn ? "See All" : "Ver Todos",
    orderId: isEn ? "Order ID" : "ID de Pedido",
    date: isEn ? "Date" : "Fecha",
    status: isEn ? "Status" : "Estado",
    total: isEn ? "Total" : "Total",
    activePlan: isEn ? "Active Plan" : "Plan Activo",
    billedMonthly: isEn ? "Billed monthly" : "Facturado mensualmente",
    premiumSupport: isEn ? "Premium Support" : "Soporte Premium",
    manageSub: isEn ? "Manage Subscription" : "Gestionar Suscripción"
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Header Banner */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary mb-1">
            {t.welcome}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {mockUser.company} &bull; {mockUser.role}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-secondary-container/15 text-secondary px-4 py-2 rounded-full font-label-sm text-label-sm font-bold">
          <span className="material-symbols-outlined text-[18px]">verified_user</span>
          {t.clientActive}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat 1 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="font-label-sm text-label-sm">{t.activeHw}</span>
            <span className="material-symbols-outlined text-secondary">devices</span>
          </div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold">{mockHardware.length}</div>
          <div className="font-caption text-caption text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            {activeWarranties} {t.underWarranty}
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="font-label-sm text-label-sm">{t.licenses}</span>
            <span className="material-symbols-outlined text-secondary">vpn_key</span>
          </div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold">{mockLicenses.length}</div>
          <div className="font-caption text-caption text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            {activeLicenses} {t.activeOp}
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="font-label-sm text-label-sm">{t.ordersPlaced}</span>
            <span className="material-symbols-outlined text-secondary">receipt_long</span>
          </div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold">{totalOrders}</div>
          <Link href="/mi-cuenta/pedidos" className="font-caption text-caption text-secondary hover:underline flex items-center gap-0.5">
            {t.viewHistory} <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
          </Link>
        </div>

        {/* Stat 4 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="font-label-sm text-label-sm">{t.maintSupport}</span>
            <span className="material-symbols-outlined text-secondary">build</span>
          </div>
          <div className="font-headline-lg text-headline-lg text-primary font-bold">Premium</div>
          <div className="font-caption text-caption text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            {t.nextCheckup}
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Orders & Active Sub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">{t.recentOrders}</h2>
            <Link href="/mi-cuenta/pedidos" className="font-label-sm text-label-sm text-secondary hover:underline">
              {t.seeAll}
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3 px-2">{t.orderId}</th>
                  <th className="py-3 px-2">{t.date}</th>
                  <th className="py-3 px-2">{t.status}</th>
                  <th className="py-3 px-2 text-right">{t.total}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {mockOrders.slice(0, 2).map((order) => (
                  <tr key={order.id} className="text-body-md text-on-surface">
                    <td className="py-4 px-2 font-bold">{order.id}</td>
                    <td className="py-4 px-2 text-on-surface-variant">{order.date}</td>
                    <td className="py-4 px-2">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {order.status === 'Delivered' ? (isEn ? 'Delivered' : 'Entregado') : (isEn ? 'Processing' : 'Procesando')}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-right font-bold">{order.total.toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Subscription Sidebar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-6">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">{t.activePlan}</h2>
            <p className="font-caption text-caption text-on-surface-variant">{t.billedMonthly}</p>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">{t.premiumSupport}</span>
            <div className="font-headline-lg text-headline-lg text-secondary font-bold">{mockSubscription.price.toFixed(2)} € <span className="text-sm font-normal text-on-surface-variant">/ {isEn ? 'mo' : 'mes'}</span></div>
          </div>

          <ul className="flex flex-col gap-3">
            {(isEn ? mockSubscription.features : [
              "Soporte telefónico y por email 24/7",
              "Garantía de respuesta técnica in-situ en 4 horas",
              "Actualizaciones automáticas de cumplimiento de TicketBAI y Verifactu"
            ]).slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex gap-2 items-start font-body-md text-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-green-600 text-[18px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <Link href="/mi-cuenta/suscripcion" className="bg-primary text-on-primary hover:bg-primary/95 text-center font-bold py-2 rounded-lg font-label-sm text-label-sm transition-colors mt-auto">
            {t.manageSub}
          </Link>
        </div>

      </div>
    </div>
  );
}
