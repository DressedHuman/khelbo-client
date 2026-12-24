import Link from 'next/link';
import { formatHour, formatMoney } from '@/lib/format';

export default function TurfCard({ turf }) {
  return (
    <Link href={`/turfs/${turf._id}`} className="card group overflow-hidden hover:border-grass">
      <img src={turf.image} alt="" className="aspect-3/2 w-full bg-line object-cover" />
      <div className="p-4">
        <h3 className="text-2xl group-hover:text-grass">{turf.name}</h3>
        <p className="text-muted">{turf.location}</p>
        <div className="mt-3 flex justify-between border-t border-line pt-3 text-sm">
          <span>
            {turf.sport}, {formatHour(turf.openHour)} to {formatHour(turf.closeHour)}
          </span>
          <strong>{formatMoney(turf.pricePerHour)}/hour</strong>
        </div>
      </div>
    </Link>
  );
}
