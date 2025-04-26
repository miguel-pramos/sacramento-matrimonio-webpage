import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel';

import { FaWhatsapp, FaLocationDot } from 'react-icons/fa6';

import Logo from '@/app/static/logo.png';
import JLG from '@/app/static/jlg.jpg';
import testimonials from '@/app/static/testimonials.json';
import Player from './player';

export const metadata: Metadata = {
	title: 'Advocacia Especializada em Anulação de Casamento',
	description:
		'Seu caminho para liberdade e comunhão com a Igreja. Saiba mais sobre o processo de declaração de nulidade matrimonial!',
};

export default function NulidadeMatrimonial() {
	return (
		<div className='h-screen'>
			<div className='h-16 border-b-2 flex items-center justify-between px-10'>
				<Link href={'/'}>
					<Image src={Logo} alt='Logotipo da empresa' width={240} />
				</Link>
				<h1 className='text-2xl font-sans font-bold'>Nulidade matrimonial</h1>
			</div>

			{/** Light bg */}
			<div className='flex px-10 justify-center lg:h-3/6'>
				
					<Player/>
			</div>

			{/** Dark bg */}
			<div className='bg-slate-800 md:px-32 pt-12 lg:pt-24 pb-16 text-slate-100 font-sans flex flex-col gap-8'>
				<div className='flex justify-center'>
					<Link
						target='_blank'
						href={
							'https://wa.me/553399368909?text=Eu%20gostaria%20de%20conversar%20com%20um%20especialista%20sobre%20Declara%C3%A7%C3%A3o%20de%20Nulidade%20Matrimonial%21'
						}>
						<Button size='xl' variant='whatsapp'>
							<FaWhatsapp /> Conversar com nossa equipe
						</Button>
					</Link>
				</div>

				<div className='flex flex-col items-center px-8'>
					<h2 className='text-3xl font-bold mb-4'>O advogado responsável</h2>
					<div className=' text-slate-100 border-2 border-orange-500 border-opacity-55 md:w-4/6 rounded-lg p-5 flex flex-col md:flex-row'>
						<p className='text-justify md:-mr-12'>
							O serviço de Declaração de Nulidade Matrimonial está sob a supervisão
							direta do <strong>Dr. José Luciano Gabriel</strong>, advogado, professor
							universitário, diácono permanente da Diocese de Governador Valadares,
							Servidor da Justiça Eclesiástica desde 2014 e Especialista em Direito
							Matrimonial Canônico. O Diácono José Luciano ministra aulas e palestras
							sobre o tema, realiza lives e disponibiliza muita informação gratuita
							sobre Direito Matrimonial Canônico no perfil do Instagram
							<Link
								target='_blank'
								href={'https://instagram.com/osacramentodomatrimonio'}>
								<strong> @osacramentodomatrimonio</strong>
							</Link>
							, além de redigir ou fazer a revisão dos libelos das pessoas que
							contratam nossos serviços de assessoria canônica.
						</p>
						<Image
							alt='Dr. José Luciano Gabriel'
							src={JLG.src}
							width={0}
							height={0}
							sizes='100%'
							className='rounded-xl m-auto md:m-0 md:relative start-20 w-40 h-auto object-cover '
						/>
					</div>
				</div>
				<div className='flex flex-col items-start px-10'>
					<h2 className='text-3xl font-bold mb-4'>Quem somos</h2>
					<p className='bg-slate-100 text-slate-800 lg:w-2/4 rounded-lg p-5 drop-shadow-md text-justify	'>
						Nosso Escritório é especializado em Declaração de Nulidade Matrimonial, com
						experiencia de mais de doze anos de atuação. Em 2023 desenvolvemos uma
						plataforma de atendimento <i>online</i> preparada para atender a{' '}
						<strong> católicos e católicas</strong> de todo o país, oferecendo
						assessoria canônica, redigindo libelos (petição inicial), orientando sobre
						documentos e todas as questões relativas ao processo de nulidade
						matrimonial. Nossa equipe adequa seu processo às exigências do Tribunal
						Eclesiástico competente para julgar seu processo de Nulidade Matrimonial.
						Nosso atendimento é 100% personalizado e direcionado à situação particular
						de cada pessoa. Cada libelo é absolutamente único e exclusivo. Hoje temos
						clientes nas cinco regiões do Brasil.
					</p>
				</div>
				<div className='flex flex-col items-end px-10'>
					<h2 className='text-3xl font-bold mb-4 text-end'>
						Porque fazemos o que fazemos
					</h2>
					<p className='bg-slate-100 text-slate-800 lg:w-2/4 rounded-lg p-5 drop-shadow-md text-justify'>
						Em todo o país há católicas e católicos que carregam por muito tempo (às
						vezes por longos anos ou até por décadas) a dor de um casamento que não deu
						certo. Muitas pessoas sequer sabem que existe uma saída para seu sofrimento,
						ofertada pela própria Igreja. Sem poderem participar da Sagrada Comunhão,
						muitas pessoas sofrem o peso da culpa, da vergonha e da autoexclusão. Só
						quem passa por isso sabe o quanto esta situação é dolorosa e incômoda. Quem
						vive uma <i>“segunda união”</i> amarga a tristeza de ter que ficar longe dos
						sacramentos e, por mais que participe da Igreja, vive à sombra do fantasma
						do casamento antigo que não deu certo.
					</p>
				</div>
			</div>

			{/* Testimonials Section */}
			<div className='flex items-center justify-center w-full mt-4'>
				<Carousel opts={{ loop: true }} className='m-auto max-w-2xl'>
					<CarouselContent>
						{testimonials.map(({ name, image, location, text }, i) => (
							<CarouselItem key={i}>
								<div className='p-4'>
									<Card className='text-justify'>
										<CardContent className='flex flex-col items-center justify-center p-6'>
											<span className='text-lg italic'>{`"${text}"`}</span>
											<div className='flex gap-4'>
												{image && (
													<Image
														className='rounded-full'
														alt='Rosto de quem deu o depoimento'
														src={image}
														height={60}
														width={60}
													/>
												)}
												<div className='mt-4'>
													<p className='font-bold'>{name}</p>
													<p className='text-sm flex gap-1 items-center text-gray-500'>
														 {location} <FaLocationDot/>
													</p>
												</div>
											</div>
										</CardContent>
									</Card>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselPrevious />
					<CarouselNext />
				</Carousel>
			</div>

			{/** Light bg */}
			<div className='flex flex-col gap-8 py-12 px-8 lg:px-32'>
				<div className='flex md:flex-row flex-col gap-4 text-justify'>
					<Card>
						<CardHeader>
							<CardTitle>O que é a nulidade matrimonial?</CardTitle>
						</CardHeader>
						<CardContent>
							<p>
								O processo de declaração de nulidade matrimonial é uma
								<strong> resposta pastoral da Igreja</strong> a quem traz a marca do
								casamento fracassado na história de sua vida. É uma mão maternal,
								amorosa e acolhedora estendida na direção das pessoas que sonham com
								a chance de voltar a viver de forma regular e de participar sem
								reservas da Santa Igreja.
							</p>
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle>Como funciona o processo?</CardTitle>
						</CardHeader>
						<CardContent>
							<p>
								O processo de nulidade matrimonial tramita no Tribunal Eclesiástico.
								Os ex-cônjuges devem acionar o Tribunal para dar início a este
								procedimento, mas não é necessário que haja consenso dos ex-cônjuges
								para que a ação de nulidade matrimonial seja proposta, ao contrário,
								se uma das partes quiser que o Tribunal Eclesiástico verifique a
								validade / nulidade de seu casamento, pode buscar o Tribunal e dar
								início ao processo.
							</p>
						</CardContent>
					</Card>
				</div>

				<div className='flex flex-col items-center gap-2'>
					<h2 className='text-2xl font-bold'>
						O processo de nulidade está de acordo com a doutrina Católica?
					</h2>
					<p className='md:w-4/6 text-justify border-2 border-orange-500 p-4 rounded-lg'>
						O Tribunal Eclesiástico e o processo de nulidade de matrimônio estão em
						<strong>
							{' '}
							plena comunhão com a Doutrina da Igreja Católica Apostólica Romana{' '}
						</strong>
						e seguem os fundamentos da Teologia do Sacramento do Matrimônio e as regras
						do Código de Direito Canônico: Um casamento religioso só é declarado nulo
						depois de um sério e rigoroso procedimento de investigação e estudo,
						portanto, não se trata de um <i>“jeitinho”</i> e muito menos da aceitação do
						divórcio, mas de um procedimento oferecido pela própria Igreja às pessoas
						que vivem a dor de um casamento que não deu certo.
					</p>
				</div>

				<div className='flex justify-center'>
					<Link
						target='_blank'
						href={
							'https://wa.me/553399368909?text=Eu%20gostaria%20de%20conversar%20com%20um%20especialista%20sobre%20Declara%C3%A7%C3%A3o%20de%20Nulidade%20Matrimonial%21'
						}>
						<Button size='xl' variant='whatsapp'>
							<FaWhatsapp /> Conversar com nossa equipe
						</Button>
					</Link>
				</div>
			</div>
		</div>
	);
}
