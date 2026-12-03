import { NextRequest, NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/storage";
import { getSchedulerStatus } from "@/lib/scheduler";
import { eMascherato, maschera } from "@/lib/segreti";

function perPagina(s: any) {
  return { ...s, backupSecretToken: maschera(s.backupSecretToken), telegramBotToken: maschera(s.telegramBotToken) };
}

export async function GET() {
  try {
    const settings = getSettings();
    return NextResponse.json({
      ok: true,
      settings: perPagina(settings),
      scheduler: getSchedulerStatus(),
    });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const attuali = getSettings();
    if (eMascherato(body?.backupSecretToken)) body.backupSecretToken = attuali.backupSecretToken;
    if (eMascherato(body?.telegramBotToken)) body.telegramBotToken = attuali.telegramBotToken;
    const updated = saveSettings(body);
    return NextResponse.json({
      ok: true,
      message: "Impostazioni aggiornate con successo",
      settings: perPagina(updated),
      scheduler: getSchedulerStatus(),
    });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
