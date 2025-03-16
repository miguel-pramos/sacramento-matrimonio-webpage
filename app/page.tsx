import { Card, CardContent } from '@/components/ui/card';
import { FaHeartBroken } from 'react-icons/fa';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa6';
import Link from 'next/link';
import { Metadata } from 'next';
import Image from 'next/image';

import BackgroundImage from './static/bg.jpeg';
import Logo from './static/logo.png';

export const metadata: Metadata = {
	title: 'José Luciano Gabriel',
	description: 'Links importantes do advogado José Luciano Gabriel'
};

const buttonsClass =
	'px-4 py-2 border-2 rounded-lg flex gap-4 items-center transition-colors hover:bg-slate-100 hover:text-slate-800';

export default function Home() {
	return (
		<div className='flex flex-col items-center justify-center h-[100dvh] bg-slate-900'>
			<main
				style={{
					backgroundImage: `url(${BackgroundImage.src})`,
					backgroundPosition: 'center',
					width: '90%',
					height: '90%',
				}}
				className='rounded-2xl flex flex-col p-10 justify-end'>
				<Card className='flex flex-col shadow-xl w-full border-0 bg-gray-700 rounded-xl bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-30'>
					<CardContent className='text-slate-200 gap-4 px-10 pt-10 grid lg:grid-cols-3 sm:grid-cols-1  items-center justify-center'>
						<Link
							className={buttonsClass}
							href={'https://instagram.com/joselucianogabriel'}>
							<FaInstagram size='1.6rem' />
							Instagram
						</Link>
						<Link
							className={buttonsClass}
							href={'https://facebook.com/joselucianogabriel'}>
							<FaFacebook size='1.6rem' />
							Facebook
						</Link>
						<Link className={buttonsClass} href={'https://wa.me/5533984093821'}>
							<FaWhatsapp size='1.6rem' />
							Whatsapp
						</Link>
						<Link className={buttonsClass} href={'/nulidade-matrimonial'}>
							<FaHeartBroken size='1.6rem' />
							Nulidade de matrimônio
						</Link>
					</CardContent>
					<Image
						className='self-center px-3 mb-6'
						src={Logo}
						alt='Logotipo da empresa'
						width={240}
					/>
				</Card>
			</main>
		</div>
	);
}
