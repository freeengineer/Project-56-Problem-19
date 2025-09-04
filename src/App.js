import { useEffect, useState, useRef } from "react";

// Modal (dialog) bileşeni oluşturacağız ve isOpen state değişkeni true olduğunda modal açılacak.
// Görevler:
// 1. Modal bileşenini yalnızca isOpen true olduğunda görünür hale getirin.
//    - Modal kapatıldığında, isOpen state'i false olarak güncellenmeli ve modal gizlenmelidir.
// 2. Kullanıcı, modal dışında bir yere tıkladığında modal kapatılmalıdır (onClick ile bu durumu yönetin).
// 3. "Modal açık" başlığını dinamik hale getirin ve açılan modalın içeriğinin props ile özelleştirilmesine izin verin.
// 4. Modal kapatıldığında veya açıldığında konsola bir mesaj yazdırın ("Modal açıldı" veya "Modal kapatıldı").

// Bonus:
// - Modal açıldığında escape tuşuna basılarak modalın kapatılabilmesini sağlayın.
// - Modal açıldığında arka planı karartarak kullanıcı dikkatini modala odaklayın (yarı saydam bir siyah katman ekleyin).
// - Modal ekran boyutlarına göre responsive olacak şekilde tasarlanmalıdır (mobil cihazlar için daha küçük bir boyut, geniş ekranlar için daha büyük bir boyut).
// - Kullanıcı modal açıkken sayfayı kaydırmayı engelleyin.

// Tailwind ile ilgili istekler:
// 1. Modal çerçevesine ve içeriğine gölge ekleyin (shadow-lg) ve daha belirgin tasarım sağlayın.
// 2. Modal açıkken "Kapalı" butonuna hover veya focus durumlarında görsel geri bildirim sağlayın (arka plan rengini veya gölgeyi değiştirin).
// 3. Arka plan karartma efekti için Tailwind kullanarak yarı saydam bir siyah katman (bg-black/50) ekleyin.
// 4. Mobil cihazlarda modalın kenarlıklarının ekrana taşmamasını sağlayacak iç kenar boşlukları (p-4) ekleyin.
// 5. Modal içeriğini ve kapat butonunu, özellikle ekran okuyucular (screen readers) için erişilebilir hale getirin (aria-labelledby ve aria-hidden gibi erişilebilirlik özniteliklerini kullanın).

export default function App() {
  const [isOpen, setOpen] = useState(false);

  function openModal() {
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
  }

  useEffect(() => {
    if (isOpen) {
      console.log("Modal açıldı");
      document.body.style.overflow = "hidden";
    } else {
      console.log("Modal kapatıldı");
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="grid place-items-center min-h-screen bg-cyan-700">
      <button
        onClick={openModal}
        className="text-3xl border-2 px-4 py-1 hover:scale-110 hover:rounded-xl hover:shadow-lg shadow-cyan-300 "
      >
        Modalı aç
      </button>
      {isOpen && (
        <Modal closeModal={closeModal} title="Modal açıldı">
          <p className="mt-4 mb-4 ">
            Bu sayfa modal yapısını anlamak ve yönetmek için tasarlandı .
          </p>
          <div className="grid place-items-center">
            <button
              onClick={closeModal}
              className="border-1 rounded-md bg-gray-300 hover:text-white hover:scale-105 px-2 py-1 mx-auto  "
            >
              Kapat
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, closeModal, title }) {
  const dialogRef = useRef();

  function handleClickOutside(e) {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        closeModal();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return (
    <div
      ref={dialogRef}
      onClick={handleClickOutside}
      className="fixed inset-0 bg-black/50 bg-opacity-90 flex items-center justify-center z-50 "
    >
      <div className="bg-white p-6 rounded  w-[80%] max-w-md sm:max-w-lg md:max-w-xl border-2 shadow-2xl">
        <h1 className="pb-2 text-lg font-bold">{title}</h1>
        {children}
      </div>
    </div>
  );
}
