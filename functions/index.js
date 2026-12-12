// Dosya: functions/index.js

const functions = require("firebase-functions");
const admin = require("firebase-admin");

// Firebase Admin SDK'sını başlat
admin.initializeApp();
const db = admin.firestore();

// Bu fonksiyon, bir e-posta alıp o e-postaya ait kullanıcı için
// bir sıfırlama kodu oluşturur ve veritabanına kaydeder.
exports.sendResetCode = functions.https.onCall(async (data, context) => {
  const email = data.email;

  if (!email) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "E-posta adresi zorunludur."
    );
  }

  try {
    // 1. E-postaya ait kullanıcıyı Authentication'dan bul
    const user = await admin.auth().getUserByEmail(email);

    // 2. 4 haneli rastgele bir kod oluştur
    const code = Math.floor(1000 + Math.random() * 9000).toString();

    // 3. Kodun son kullanma tarihini belirle (10 dakika sonrası)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // 4. Bu bilgileri Firestore'daki `passwordResets` koleksiyonuna kaydet
    // Döküman ID'si olarak kullanıcının UID'sini kullanıyoruz.
    await db.collection("passwordResets").doc(user.uid).set({
      email: email,
      code: code,
      expiresAt: expiresAt,
    });

    // --- E-POSTA GÖNDERME KISMI BİR SONRAKİ ADIMDA EKLENECEK ---
    // Şimdilik kodu sadece konsola yazdırarak test edebiliriz.
    functions.logger.log(`Kullanıcı: ${email}, Sıfırlama Kodu: ${code}`);

    return { success: true, message: "Sıfırlama kodu oluşturuldu." };

  } catch (error) {
    functions.logger.error("Hata:", error);
    // Kullanıcı bulunamazsa 'auth/user-not-found' hatası döner
    if (error.code === "auth/user-not-found") {
      throw new functions.https.HttpsError(
        "not-found",
        "Bu e-posta adresi ile kayıtlı bir kullanıcı bulunamadı."
      );
    }
    throw new functions.https.HttpsError(
      "internal",
      "Kod oluşturulurken bir hata oluştu."
    );
  }
});