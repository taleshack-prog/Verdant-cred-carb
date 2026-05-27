import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { credit, qty, total, form, orderId } = body;

    await resend.emails.send({
      from: 'Verdant Marketplace <onboarding@resend.dev>',
      to: ['talhack@yahoo.com'],
      subject: `Novo pedido ${orderId} — ${form.razao}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a1f0e;color:white;padding:24px;border-radius:12px">
          <div style="background:#3a8a42;padding:16px;border-radius:8px;margin-bottom:20px">
            <h1 style="margin:0;font-size:20px">🌿 Novo pedido Verdant</h1>
            <p style="margin:4px 0 0;opacity:0.8;font-size:13px">Pedido ${orderId} recebido</p>
          </div>

          <h2 style="color:#4ade80;font-size:15px;margin:0 0 12px">Dados da empresa</h2>
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <tr><td style="padding:6px 0;color:#94a3b8">Razao Social</td><td style="padding:6px 0;font-weight:500">${form.razao}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">CNPJ</td><td style="padding:6px 0">${form.cnpj}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Email</td><td style="padding:6px 0">${form.email}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Responsavel</td><td style="padding:6px 0">${form.responsavel}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Telefone</td><td style="padding:6px 0">${form.telefone || '—'}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Motivo</td><td style="padding:6px 0">${form.motivo || '—'}</td></tr>
          </table>

          <h2 style="color:#4ade80;font-size:15px;margin:20px 0 12px">Credito solicitado</h2>
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <tr><td style="padding:6px 0;color:#94a3b8">Credito</td><td style="padding:6px 0;font-family:monospace">${credit.id}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Tipo</td><td style="padding:6px 0">${credit.type}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Produtor</td><td style="padding:6px 0">${credit.producer}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8">Quantidade</td><td style="padding:6px 0">${qty} lote(s) — ${(credit.volume * qty).toFixed(4)} tCO2e</td></tr>
          </table>

          <div style="background:#112a14;border:1px solid rgba(77,179,87,0.3);border-radius:8px;padding:14px;margin-top:20px">
            <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:bold">
              <span>Total a pagar</span>
              <span style="color:#facc15">R$ ${total}</span>
            </div>
          </div>

          <div style="margin-top:20px;padding:14px;background:rgba(96,165,250,0.1);border-radius:8px;font-size:12px;color:#94a3b8">
            <strong style="color:white">Proximo passo:</strong> Responda este email com os dados Pix para pagamento.<br>
            Apos confirmacao, emita o certificado PDF pelo Console Admin.
          </div>

          <p style="margin-top:20px;font-size:11px;color:#64748b;text-align:center">
            Verdant Technologies — verdant-admin.vercel.app
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, orderId });
  } catch (error: any) {
    console.error('Email error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
